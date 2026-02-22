// Skill matching and ATS compatibility scoring system

export interface SkillMatchResult {
  skillMatchPercentage: number;
  atsScore: number;
  matchedSkills: string[];
  unmatchedRequiredSkills: string[];
  status: 'shortlisted' | 'under_review' | 'requires_attention';
  breakdown: {
    exactMatches: string[];
    categoryMatches: string[];
    missingRequiredSkills: string[];
  };
}

// Skill categories for semantic matching
const skillCategories = {
  'backend': ['Java', 'Python', 'Node.js', 'Go', 'Ruby', 'C#', '.NET', 'PHP'],
  'frontend': ['React', 'Angular', 'Vue', 'JavaScript', 'TypeScript', 'CSS', 'HTML', 'Tailwind'],
  'database': ['MySQL', 'MongoDB', 'PostgreSQL', 'SQL', 'Redis', 'Cassandra', 'Oracle'],
  'devops': ['Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP', 'CI/CD', 'Jenkins', 'GitLab'],
  'framework': ['Spring Boot', 'Express', 'Django', 'FastAPI', 'Next.js', 'NestJS'],
  'database_orm': ['Hibernate', 'JPA', 'Sequelize', 'TypeORM', 'SQLAlchemy'],
  'api': ['REST APIs', 'GraphQL', 'WebSockets', 'gRPC'],
  'version_control': ['Git', 'GitHub', 'GitLab', 'Bitbucket'],
  'testing': ['Jest', 'JUnit', 'Pytest', 'Mocha', 'Selenium'],
  'architecture': ['Microservices', 'Monolithic', 'Serverless', 'Problem Solving', 'System Design'],
};

// Calculate exact skill match
const calculateExactMatch = (candidateSkills: string[], requiredSkills: string[]): { matched: string[]; unmatched: string[] } => {
  const candidateSkillsLower = candidateSkills.map(s => s.toLowerCase());
  const matched: string[] = [];
  const unmatched: string[] = [];

  requiredSkills.forEach(skill => {
    const skillLower = skill.toLowerCase();
    if (candidateSkillsLower.includes(skillLower)) {
      matched.push(skill);
    } else {
      unmatched.push(skill);
    }
  });

  return { matched, unmatched };
};

// Find semantic category matches
const findCategoryMatches = (candidateSkills: string[], unmatchedSkills: string[]): string[] => {
  const categoryMatches: string[] = [];
  const candidateSkillsLower = candidateSkills.map(s => s.toLowerCase());

  unmatchedSkills.forEach(skill => {
    const skillLower = skill.toLowerCase();
    
    // Check if candidate has any skill in the same category
    for (const [category, skills] of Object.entries(skillCategories)) {
      if (skills.some(s => s.toLowerCase() === skillLower)) {
        // Found the category of the missing skill
        if (candidateSkillsLower.some(candSkill => 
          skills.some(catSkill => catSkill.toLowerCase() === candSkill)
        )) {
          categoryMatches.push(skill);
        }
      }
    }
  });

  return categoryMatches;
};

// Calculate ATS Compatibility Score based on multiple factors
export const calculateATSScore = (
  candidateSkills: string[],
  requiredSkills: string[],
  preferredSkills: string[] = [],
  yearsOfExperience: number = 0,
  hasRequiredExperience: boolean = true
): number => {
  let score = 100;

  // Missing required skills (severe penalty)
  const { matched: exactMatches, unmatched } = calculateExactMatch(candidateSkills, requiredSkills);
  const unmatchedCount = unmatched.length;
  const totalRequired = requiredSkills.length;

  if (totalRequired > 0) {
    const missingPercentage = (unmatchedCount / totalRequired) * 100;
    score -= missingPercentage * 0.4; // 40% of score based on missing required skills
  }

  // Preferred skills (minor bonus/penalty)
  if (preferredSkills.length > 0) {
    const { matched: preferredMatched } = calculateExactMatch(candidateSkills, preferredSkills);
    const preferredMatchPercentage = (preferredMatched.length / preferredSkills.length) * 100;
    score -= (100 - preferredMatchPercentage) * 0.1; // 10% of score based on preferred skills
  }

  // Experience validation (15% of score)
  if (!hasRequiredExperience) {
    score -= 15;
  }

  // Overall candidate skill count (should have relevant skills)
  if (candidateSkills.length === 0) {
    score -= 20;
  }

  return Math.max(0, Math.min(100, Math.round(score)));
};

// Calculate skill match percentage
export const calculateSkillMatchPercentage = (
  candidateSkills: string[],
  requiredSkills: string[]
): number => {
  if (requiredSkills.length === 0) return 100;

  const { matched } = calculateExactMatch(candidateSkills, requiredSkills);
  return Math.round((matched.length / requiredSkills.length) * 100);
};

// Main skill matching function
export const matchCandidateToJob = (
  candidateSkills: string[],
  requiredSkills: string[],
  preferredSkills: string[] = [],
  yearsOfExperience: number = 0,
  requiredExperience: number = 0
): SkillMatchResult => {
  const skillMatchPercentage = calculateSkillMatchPercentage(candidateSkills, requiredSkills);
  
  const { matched: exactMatches, unmatched } = calculateExactMatch(candidateSkills, requiredSkills);
  const categoryMatches = findCategoryMatches(candidateSkills, unmatched);
  
  const hasRequiredExperience = yearsOfExperience >= requiredExperience;
  const atsScore = calculateATSScore(
    candidateSkills,
    requiredSkills,
    preferredSkills,
    yearsOfExperience,
    hasRequiredExperience
  );

  // Determine status
  let status: 'shortlisted' | 'under_review' | 'requires_attention';
  if (skillMatchPercentage >= 95 && atsScore >= 95) {
    status = 'shortlisted';
  } else if (skillMatchPercentage >= 75 && atsScore >= 75) {
    status = 'under_review';
  } else {
    status = 'requires_attention';
  }

  // Combine exact and category matches
  const matchedSkills = [...exactMatches, ...categoryMatches];

  return {
    skillMatchPercentage,
    atsScore,
    matchedSkills,
    unmatchedRequiredSkills: unmatched.filter(s => !categoryMatches.includes(s)),
    status,
    breakdown: {
      exactMatches,
      categoryMatches,
      missingRequiredSkills: unmatched.filter(s => !categoryMatches.includes(s)),
    },
  };
};

// Detailed skill breakdown for display
export interface SkillBreakdown {
  skill: string;
  required: boolean;
  matched: boolean;
  type: 'exact' | 'category' | 'missing';
}

export const getDetailedSkillBreakdown = (
  candidateSkills: string[],
  requiredSkills: string[],
  preferredSkills: string[] = []
): SkillBreakdown[] => {
  const allSkills = [...new Set([...requiredSkills, ...preferredSkills])];
  const { matched: exactMatches, unmatched } = calculateExactMatch(candidateSkills, requiredSkills);
  const categoryMatches = findCategoryMatches(candidateSkills, unmatched);

  return allSkills.map(skill => {
    const isRequired = requiredSkills.includes(skill);
    const isExactMatch = exactMatches.includes(skill);
    const isCategoryMatch = categoryMatches.includes(skill);
    const isMissing = unmatched.includes(skill) && !isCategoryMatch;

    return {
      skill,
      required: isRequired,
      matched: isExactMatch || isCategoryMatch,
      type: isExactMatch ? 'exact' : isCategoryMatch ? 'category' : 'missing',
    };
  });
};

// Check if candidate should be shortlisted
export const shouldBeShortlisted = (
  candidateSkills: string[],
  requiredSkills: string[],
  preferredSkills: string[] = [],
  yearsOfExperience: number = 0,
  requiredExperience: number = 0
): boolean => {
  const result = matchCandidateToJob(
    candidateSkills,
    requiredSkills,
    preferredSkills,
    yearsOfExperience,
    requiredExperience
  );

  return result.skillMatchPercentage >= 95 && result.atsScore >= 95;
};
