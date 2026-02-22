import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface SimpleUser {
  id: string;
  email: string;
  fullName: string;
  mobile: string | null;
}

interface AuthContextType {
  user: SimpleUser | null;
  loading: boolean;
  userRole: 'student' | 'admin' | 'employer' | null;
  profile: SimpleUser | null;
  emailVerified: boolean;
  signUp: (email: string, password: string, fullName: string, mobile?: string) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  verifyEmail: (token: string) => Promise<{ error: Error | null }>;
  resendVerificationEmail: (email: string, fullName: string) => Promise<{ error: Error | null }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper function to get users database from localStorage
const getUsersDatabase = (): Record<string, { password: string; fullName: string; mobile: string | null; id: string }> => {
  try {
    const stored = localStorage.getItem('usersDatabase');
    return stored ? JSON.parse(stored) : {};
  } catch (error) {
    console.error('Error reading users database:', error);
    return {};
  }
};

// Helper function to save users database to localStorage
const saveUsersDatabase = (users: Record<string, any>) => {
  try {
    localStorage.setItem('usersDatabase', JSON.stringify(users));
  } catch (error) {
    console.error('Error saving users database:', error);
  }
};

// Initialize demo users for testing
const initializeDemoUsers = () => {
  const users = getUsersDatabase();

  // Only initialize if database is empty
  if (Object.keys(users).length === 0) {
    const demoUsers = {
      'jkeerthi507@gmail.com': {
        id: 'user-1',
        password: '123456',
        fullName: 'Keerthi',
        mobile: '9876543210',
      },
      'test@example.com': {
        id: 'user-2',
        password: 'password123',
        fullName: 'Test User',
        mobile: '9876543211',
      },
    };
    saveUsersDatabase(demoUsers);
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SimpleUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<'student' | 'admin' | 'employer' | null>(null);
  const [profile, setProfile] = useState<SimpleUser | null>(null);
  const [emailVerified, setEmailVerified] = useState(true);

  useEffect(() => {
    // Initialize demo users on first load
    initializeDemoUsers();

    // Check Supabase session first
    const checkSupabaseSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();

        if (session?.user) {
          // User is logged in via Supabase
          const { data: profileData } = await supabase
            .from('profiles')
            .select('full_name, mobile')
            .eq('user_id', session.user.id)
            .maybeSingle();

          const { data: roleData } = await supabase
            .from('user_roles')
            .select('role')
            .eq('user_id', session.user.id)
            .maybeSingle();

          const simpleUser: SimpleUser = {
            id: session.user.id,
            email: session.user.email || '',
            fullName: profileData?.full_name || session.user.user_metadata?.full_name || '',
            mobile: profileData?.mobile || null,
          };

          setUser(simpleUser);
          setProfile(simpleUser);
          setUserRole((roleData?.role as 'student' | 'admin' | 'employer') || 'student');
        } else {
          // Check localStorage for legacy users
          const storedUser = localStorage.getItem('currentUser');
          if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            setProfile(parsedUser);
            setUserRole('student'); // Default role for legacy users
          }
        }
      } catch (error) {
        console.error('Error checking session:', error);
        // Fallback to localStorage
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
          setProfile(parsedUser);
          setUserRole('student');
        }
      } finally {
        setLoading(false);
      }
    };

    checkSupabaseSession();

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        const { data: profileData } = await supabase
          .from('profiles')
          .select('full_name, mobile')
          .eq('user_id', session.user.id)
          .maybeSingle();

        const { data: roleData } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', session.user.id)
          .maybeSingle();

        const simpleUser: SimpleUser = {
          id: session.user.id,
          email: session.user.email || '',
          fullName: profileData?.full_name || session.user.user_metadata?.full_name || '',
          mobile: profileData?.mobile || null,
        };

        setUser(simpleUser);
        setProfile(simpleUser);
        setUserRole((roleData?.role as 'student' | 'admin' | 'employer') || 'student');
      } else {
        setUser(null);
        setProfile(null);
        setUserRole(null);
      }
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const signUp = async (email: string, password: string, fullName: string, mobile?: string) => {
    try {
      const users = getUsersDatabase();

      // Check if user already exists
      if (users[email]) {
        return { error: new Error('Email already registered') };
      }

      const userId = Math.random().toString(36).substr(2, 9);

      // Create user in database
      users[email] = {
        password,
        fullName,
        mobile: mobile || null,
        id: userId,
      };

      // Save to localStorage
      saveUsersDatabase(users);

      const newUser: SimpleUser = {
        id: userId,
        email,
        fullName,
        mobile: mobile || null,
      };

      // Auto login
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      setUser(newUser);
      setProfile(newUser);
      setUserRole('student');

      return { error: null };
    } catch (error) {
      return { error: error as Error };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const users = getUsersDatabase();
      const userData = users[email];

      if (!userData || userData.password !== password) {
        return { error: new Error('Invalid email or password') };
      }

      const currentUser: SimpleUser = {
        id: userData.id,
        email,
        fullName: userData.fullName,
        mobile: userData.mobile,
      };

      localStorage.setItem('currentUser', JSON.stringify(currentUser));
      setUser(currentUser);
      setProfile(currentUser);
      setUserRole('student');

      return { error: null };
    } catch (error) {
      return { error: error as Error };
    }
  };

  const signOut = async () => {
    try {
      await supabase.auth.signOut();
    } catch (error) {
      console.error('Error signing out from Supabase:', error);
    }
    localStorage.removeItem('currentUser');
    setUser(null);
    setProfile(null);
    setUserRole(null);
    setEmailVerified(false);
  };

  const refreshProfile = async () => {
    // Profile is already up to date
  };

  const verifyEmail = async (token: string) => {
    return { error: null };
  };

  const resendVerificationEmail = async (email: string, fullName: string) => {
    return { error: null };
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        userRole,
        profile,
        emailVerified,
        signUp,
        signIn,
        signOut,
        refreshProfile,
        verifyEmail,
        resendVerificationEmail,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
