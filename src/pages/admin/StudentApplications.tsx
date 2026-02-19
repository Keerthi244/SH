import { useState, useMemo, useEffect } from 'react';
import { Search, Filter, ChevronDown, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface StudentApplication {
  id: number;
  fullName: string;
  email: string;
  mobileNumber: string;
  qualification: string;
  appliedJobRole: string;
  applicationDate: string;
  status: 'Pending' | 'Shortlisted' | 'Rejected';
}

// Mock data
const mockApplications: StudentApplication[] = [
  {
    id: 1,
    fullName: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    mobileNumber: '9876543210',
    qualification: 'B.Tech Computer Science',
    appliedJobRole: 'Java Full Stack Developer',
    applicationDate: '2024-01-15',
    status: 'Shortlisted',
  },
  {
    id: 2,
    fullName: 'Arjun Kumar',
    email: 'arjun.kumar@email.com',
    mobileNumber: '9765432109',
    qualification: 'B.Tech Information Technology',
    appliedJobRole: 'Frontend Developer',
    applicationDate: '2024-01-14',
    status: 'Pending',
  },
  {
    id: 3,
    fullName: 'Neha Singh',
    email: 'neha.singh@email.com',
    mobileNumber: '9654321098',
    qualification: 'B.Com',
    appliedJobRole: 'HR Recruiter',
    applicationDate: '2024-01-13',
    status: 'Shortlisted',
  },
  {
    id: 4,
    fullName: 'Rohan Patel',
    email: 'rohan.patel@email.com',
    mobileNumber: '9543210987',
    qualification: 'M.Tech AI/ML',
    appliedJobRole: 'Python Data Engineer',
    applicationDate: '2024-01-12',
    status: 'Rejected',
  },
  {
    id: 5,
    fullName: 'Anjali Mishra',
    email: 'anjali.mishra@email.com',
    mobileNumber: '9432109876',
    qualification: 'B.Tech Computer Science',
    appliedJobRole: 'DevOps Engineer',
    applicationDate: '2024-01-11',
    status: 'Pending',
  },
  {
    id: 6,
    fullName: 'Rahul Gupta',
    email: 'rahul.gupta@email.com',
    mobileNumber: '9321098765',
    qualification: 'B.Design',
    appliedJobRole: 'UI/UX Designer',
    applicationDate: '2024-01-10',
    status: 'Shortlisted',
  },
  {
    id: 7,
    fullName: 'Disha Verma',
    email: 'disha.verma@email.com',
    mobileNumber: '9210987654',
    qualification: 'Bachelor of Nursing',
    appliedJobRole: 'Staff Nurse',
    applicationDate: '2024-01-09',
    status: 'Pending',
  },
  {
    id: 8,
    fullName: 'Vikram Singh',
    email: 'vikram.singh@email.com',
    mobileNumber: '9109876543',
    qualification: 'B.Tech Electronics',
    appliedJobRole: 'Backend Node.js Developer',
    applicationDate: '2024-01-08',
    status: 'Shortlisted',
  },
  {
    id: 9,
    fullName: 'Meera Nair',
    email: 'meera.nair@email.com',
    mobileNumber: '8998765432',
    qualification: 'B.A Marketing',
    appliedJobRole: 'Digital Marketing Executive',
    applicationDate: '2024-01-07',
    status: 'Rejected',
  },
  {
    id: 10,
    fullName: 'Sanjay Kumar',
    email: 'sanjay.kumar@email.com',
    mobileNumber: '8887654321',
    qualification: 'B.Tech Computer Science',
    appliedJobRole: 'Java Full Stack Developer',
    applicationDate: '2024-01-06',
    status: 'Pending',
  },
];

const StudentApplications = () => {
  const [applications, setApplications] = useState<StudentApplication[]>(mockApplications);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterJobRole, setFilterJobRole] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [sortBy, setSortBy] = useState<'date' | 'name'>('date');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Load applications from localStorage and merge with mock data
  useEffect(() => {
    const storedApplications = JSON.parse(localStorage.getItem('jobApplications') || '[]');
    const mergedApplications = [...mockApplications, ...storedApplications];
    setApplications(mergedApplications);
  }, []);

  // Get unique job roles for filter
  const uniqueJobRoles = Array.from(new Set(applications.map((app) => app.appliedJobRole))).sort();

  // Filter and search logic
  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const matchesSearch =
        app.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.email.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesJobRole = filterJobRole === '' || app.appliedJobRole === filterJobRole;
      const matchesStatus = filterStatus === '' || app.status === filterStatus;

      return matchesSearch && matchesJobRole && matchesStatus;
    });
  }, [searchQuery, filterJobRole, filterStatus]);

  // Sort logic
  const sortedApplications = useMemo(() => {
    const sorted = [...filteredApplications];
    if (sortBy === 'date') {
      sorted.sort((a, b) => new Date(b.applicationDate).getTime() - new Date(a.applicationDate).getTime());
    } else if (sortBy === 'name') {
      sorted.sort((a, b) => a.fullName.localeCompare(b.fullName));
    }
    return sorted;
  }, [filteredApplications, sortBy]);

  // Pagination logic
  const totalPages = Math.ceil(sortedApplications.length / itemsPerPage);
  const paginatedApplications = sortedApplications.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Statistics
  const stats = {
    total: applications.length,
    pending: applications.filter((app) => app.status === 'Pending').length,
    shortlisted: applications.filter((app) => app.status === 'Shortlisted').length,
    rejected: applications.filter((app) => app.status === 'Rejected').length,
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Shortlisted':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'Rejected':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const handleReset = () => {
    setSearchQuery('');
    setFilterJobRole('');
    setFilterStatus('');
    setSortBy('date');
    setCurrentPage(1);
  };

  const handleStatusUpdate = (appId: number, newStatus: 'Pending' | 'Shortlisted' | 'Rejected') => {
    const updatedApplications = applications.map((app) =>
      app.id === appId ? { ...app, status: newStatus } : app
    );
    setApplications(updatedApplications);

    // Save updated status to localStorage
    const storedApplications = JSON.parse(localStorage.getItem('jobApplications') || '[]');
    const updatedStored = storedApplications.map((app: StudentApplication) =>
      app.id === appId ? { ...app, status: newStatus } : app
    );
    localStorage.setItem('jobApplications', JSON.stringify(updatedStored));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Student Applications</h1>
          <p className="text-gray-600 mt-1">Manage and track all job applications</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Download className="h-4 w-4 mr-2" />
          Export Data
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-gray-600 text-sm font-medium">Total Applications</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">{stats.total}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-gray-600 text-sm font-medium">Pending</p>
              <p className="text-3xl font-bold text-yellow-600 mt-2">{stats.pending}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-gray-600 text-sm font-medium">Shortlisted</p>
              <p className="text-3xl font-bold text-green-600 mt-2">{stats.shortlisted}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-gray-600 text-sm font-medium">Rejected</p>
              <p className="text-3xl font-bold text-red-600 mt-2">{stats.rejected}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filter & Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-10"
              />
            </div>

            {/* Filters Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Job Role Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Job Role</label>
                <Select value={filterJobRole} onValueChange={(value) => {
                  setFilterJobRole(value);
                  setCurrentPage(1);
                }}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Job Roles" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Job Roles</SelectItem>
                    {uniqueJobRoles.map((role) => (
                      <SelectItem key={role} value={role}>
                        {role}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Status Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <Select value={filterStatus} onValueChange={(value) => {
                  setFilterStatus(value);
                  setCurrentPage(1);
                }}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Statuses</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Shortlisted">Shortlisted</SelectItem>
                    <SelectItem value="Rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Sort By */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sort by..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="date">Latest Date</SelectItem>
                    <SelectItem value="name">Name (A-Z)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Reset Button */}
            <Button
              onClick={handleReset}
              variant="outline"
              className="w-full md:w-auto"
            >
              Reset Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardDescription>
            Showing {paginatedApplications.length} of {sortedApplications.length} applications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Full Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Mobile</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Qualification</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Job Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {paginatedApplications.length > 0 ? (
                  paginatedApplications.map((app) => (
                    <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm text-gray-900 font-medium">{app.fullName}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{app.email}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{app.mobileNumber}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{app.qualification}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{app.appliedJobRole}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(app.applicationDate).toLocaleDateString('en-IN')}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <Select
                          value={app.status}
                          onValueChange={(value: any) => handleStatusUpdate(app.id, value)}
                        >
                          <SelectTrigger className={`w-32 text-xs ${getStatusColor(app.status)}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Pending">Pending</SelectItem>
                            <SelectItem value="Shortlisted">Shortlisted</SelectItem>
                            <SelectItem value="Rejected">Rejected</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                      No applications found matching your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                Page {currentPage} of {totalPages}
              </p>
              <div className="flex gap-2">
                <Button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  variant="outline"
                  size="sm"
                >
                  Previous
                </Button>
                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      variant={currentPage === page ? 'default' : 'outline'}
                      size="sm"
                      className="min-w-10"
                    >
                      {page}
                    </Button>
                  ))}
                </div>
                <Button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  variant="outline"
                  size="sm"
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default StudentApplications;
