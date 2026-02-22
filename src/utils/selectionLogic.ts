// Final Selection Logic - Combines all scores and determines candidate status

export interface AllScores {
  atsScore?: number; // ATS Skill Matching Score (0-100)
  mcqScore?: number; // MCQ Test Score (0-100)
  codingScore?: number; // Coding Test Score (0-100)
  interviewScore?: number; // AI Interview Score (0-100)
}

export interface SelectionResult {
  selected: boolean;
  finalScore: number;
  breakdown: {
    atsScore: number;
    mcqScore: number;
    codingScore: number;
    interviewScore: number;
  };
  selectionThreshold: number;
  reason: string;
  nextSteps: string[];
}

// Score Weights (sum should equal 100)
const SCORE_WEIGHTS = {
  ats: 0.15, // 15% - Initial profile matching
  mcq: 0.20, // 20% - Fundamental knowledge
  coding: 0.35, // 35% - Problem-solving and coding ability
  interview: 0.30, // 30% - Technical depth and communication
};

// Selection Thresholds
const SELECTION_THRESHOLD = 90; // ≥90% for selection
const PASS_THRESHOLD = 70; // ≥70% to proceed to next round

/**
 * Validate and normalize scores
 */
export const validateScore = (score: number | undefined): number => {
  if (score === undefined || score === null) return 0;
  const num = typeof score === 'string' ? parseInt(score, 10) : score;
  return Math.max(0, Math.min(100, num)); // Clamp between 0-100
};

/**
 * Calculate weighted final score
 */
export const calculateFinalScore = (scores: AllScores): number => {
  const atsScore = validateScore(scores.atsScore);
  const mcqScore = validateScore(scores.mcqScore);
  const codingScore = validateScore(scores.codingScore);
  const interviewScore = validateScore(scores.interviewScore);

  const weightedScore =
    atsScore * SCORE_WEIGHTS.ats +
    mcqScore * SCORE_WEIGHTS.mcq +
    codingScore * SCORE_WEIGHTS.coding +
    interviewScore * SCORE_WEIGHTS.interview;

  return Math.round(weightedScore);
};

/**
 * Determine if candidate should be selected
 */
export const isSelected = (finalScore: number): boolean => {
  return finalScore >= SELECTION_THRESHOLD;
};

/**
 * Get selection result with detailed breakdown
 */
export const getSelectionResult = (scores: AllScores): SelectionResult => {
  const atsScore = validateScore(scores.atsScore);
  const mcqScore = validateScore(scores.mcqScore);
  const codingScore = validateScore(scores.codingScore);
  const interviewScore = validateScore(scores.interviewScore);

  const finalScore = calculateFinalScore(scores);
  const selected = isSelected(finalScore);

  // Determine reason for selection/rejection
  let reason = '';
  let nextSteps: string[] = [];

  if (selected) {
    reason = `Congratulations! Your combined score of ${finalScore}% meets the selection criteria (≥${SELECTION_THRESHOLD}%).`;
    nextSteps = [
      'Review and sign the offer letter',
      'Complete onboarding documentation',
      'Schedule your joining date',
      'Prepare for team introduction and orientation',
      'Set up your workspace and development environment',
    ];
  } else {
    const reasons: string[] = [];

    if (atsScore < PASS_THRESHOLD) {
      reasons.push(`ATS Score (${atsScore}%) - Improve your skills matching`);
    }
    if (mcqScore < PASS_THRESHOLD) {
      reasons.push(`MCQ Score (${mcqScore}%) - Focus on fundamental concepts`);
    }
    if (codingScore < PASS_THRESHOLD) {
      reasons.push(`Coding Score (${codingScore}%) - Practice algorithms and data structures`);
    }
    if (interviewScore < PASS_THRESHOLD) {
      reasons.push(`Interview Score (${interviewScore}%) - Work on communication and technical depth`);
    }

    if (finalScore < SELECTION_THRESHOLD) {
      reason = `Your overall score is ${finalScore}%, which is below the selection threshold of ${SELECTION_THRESHOLD}%.`;
    }

    if (reasons.length > 0) {
      reason += ` Areas to improve: ${reasons.join(', ')}.`;
    }

    nextSteps = [
      'Review the feedback provided below',
      'Identify areas for improvement',
      'Practice coding problems and algorithms',
      'Build more projects to gain experience',
      'Consider pursuing relevant certifications',
      'Apply again for future opportunities',
    ];
  }

  return {
    selected,
    finalScore,
    breakdown: {
      atsScore,
      mcqScore,
      codingScore,
      interviewScore,
    },
    selectionThreshold: SELECTION_THRESHOLD,
    reason,
    nextSteps,
  };
};

/**
 * Get score contribution details
 */
export const getScoreContribution = (scores: AllScores) => {
  const atsScore = validateScore(scores.atsScore);
  const mcqScore = validateScore(scores.mcqScore);
  const codingScore = validateScore(scores.codingScore);
  const interviewScore = validateScore(scores.interviewScore);

  return [
    {
      name: 'ATS Skill Matching',
      score: atsScore,
      weight: SCORE_WEIGHTS.ats,
      contribution: Math.round(atsScore * SCORE_WEIGHTS.ats),
      description: 'Your profile match with job requirements',
    },
    {
      name: 'MCQ Test',
      score: mcqScore,
      weight: SCORE_WEIGHTS.mcq,
      contribution: Math.round(mcqScore * SCORE_WEIGHTS.mcq),
      description: 'Fundamental knowledge and concepts',
    },
    {
      name: 'Coding Test',
      score: codingScore,
      weight: SCORE_WEIGHTS.coding,
      contribution: Math.round(codingScore * SCORE_WEIGHTS.coding),
      description: 'Problem-solving and coding ability',
    },
    {
      name: 'Final Interview',
      score: interviewScore,
      weight: SCORE_WEIGHTS.interview,
      contribution: Math.round(interviewScore * SCORE_WEIGHTS.interview),
      description: 'Technical depth and communication',
    },
  ];
};

/**
 * Get performance level badge
 */
export const getPerformanceLevel = (score: number): {
  level: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  color: string;
  bgColor: string;
  textColor: string;
} => {
  if (score >= 90) {
    return {
      level: 'Excellent',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      textColor: 'text-green-800',
    };
  } else if (score >= 75) {
    return {
      level: 'Good',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-800',
    };
  } else if (score >= 60) {
    return {
      level: 'Fair',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      textColor: 'text-yellow-800',
    };
  } else {
    return {
      level: 'Poor',
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      textColor: 'text-red-800',
    };
  }
};

/**
 * Check if candidate passed a specific round
 */
export const hasPassedRound = (score: number | undefined): boolean => {
  const validated = validateScore(score);
  return validated >= PASS_THRESHOLD;
};

/**
 * Get all scores from localStorage
 */
export const getAllCandidateScores = (): AllScores => {
  try {
    const atsData = localStorage.getItem('atsScore');
    const mcqData = JSON.parse(localStorage.getItem('mcqTestResult') || '{}');
    const codingData = JSON.parse(localStorage.getItem('codingTestResult') || '{}');
    const finalData = JSON.parse(localStorage.getItem('finalScore') || '{}');

    return {
      atsScore: atsData ? parseInt(atsData, 10) : undefined,
      mcqScore: mcqData.score,
      codingScore: codingData.score,
      interviewScore: finalData.score,
    };
  } catch (error) {
    console.error('Error retrieving scores:', error);
    return {};
  }
};

/**
 * Save candidate selection status
 */
export const saveCandidateStatus = (result: SelectionResult) => {
  try {
    localStorage.setItem(
      'candidateSelectionStatus',
      JSON.stringify({
        ...result,
        evaluatedAt: new Date().toISOString(),
      })
    );
  } catch (error) {
    console.error('Error saving selection status:', error);
  }
};

/**
 * Get saved selection status
 */
export const getCandidateStatus = () => {
  try {
    const status = localStorage.getItem('candidateSelectionStatus');
    return status ? JSON.parse(status) : null;
  } catch (error) {
    console.error('Error retrieving selection status:', error);
    return null;
  }
};
