import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, TrendingUp, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  matchCandidateToJob,
  getDetailedSkillBreakdown,
  SkillMatchResult,
  SkillBreakdown,
} from '@/utils/skillMatching';

interface ATSSkillMatcherProps {
  candidateSkills: string[];
  requiredSkills: string[];
  preferredSkills?: string[];
  yearsOfExperience?: number;
  requiredExperience?: number;
  jobTitle?: string;
  companyName?: string;
}

export default function ATSSkillMatcher({
  candidateSkills,
  requiredSkills,
  preferredSkills = [],
  yearsOfExperience = 0,
  requiredExperience = 0,
  jobTitle = 'Job',
  companyName = 'Company',
}: ATSSkillMatcherProps) {
  const matchResult = matchCandidateToJob(
    candidateSkills,
    requiredSkills,
    preferredSkills,
    yearsOfExperience,
    requiredExperience
  );

  const skillBreakdown = getDetailedSkillBreakdown(candidateSkills, requiredSkills, preferredSkills);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'shortlisted':
        return 'from-green-600 to-emerald-600';
      case 'under_review':
        return 'from-yellow-600 to-amber-600';
      default:
        return 'from-red-600 to-rose-600';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'shortlisted':
        return 'Shortlisted';
      case 'under_review':
        return 'Under Review';
      default:
        return 'Requires Attention';
    }
  };

  const getScoreLabel = (score: number) => {
    if (score >= 90) return 'Excellent';
    if (score >= 75) return 'Good';
    if (score >= 60) return 'Fair';
    return 'Poor';
  };

  return (
    <div className="space-y-6 w-full">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-lg p-8"
      >
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">ATS Skill Matching Analysis</h2>
          <p className="text-gray-600">
            Position: <span className="font-semibold text-blue-600">{jobTitle}</span> at{' '}
            <span className="font-semibold">{companyName}</span>
          </p>
        </div>

        {/* Status Badge */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-4 mb-6"
        >
          <div
            className={`relative w-24 h-24 rounded-full bg-gradient-to-r ${getStatusColor(
              matchResult.status
            )} flex items-center justify-center shadow-lg`}
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-white">
                {matchResult.atsScore.toFixed(0)}
              </div>
              <div className="text-xs font-semibold text-white/90">ATS Score</div>
            </div>
          </div>

          <div className="flex-1">
            <div className="mb-2">
              <h3 className="text-2xl font-bold text-gray-900">{getStatusText(matchResult.status)}</h3>
              <p className="text-gray-600 text-sm mt-1">
                {matchResult.status === 'shortlisted'
                  ? 'You meet the criteria for shortlisting. An interview call will be sent soon!'
                  : matchResult.status === 'under_review'
                  ? 'Your profile is under review. We may contact you soon.'
                  : 'Your profile needs more skills to match the job requirements.'}
              </p>
            </div>
            {matchResult.status === 'shortlisted' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="inline-block"
              >
                <Badge className="bg-green-100 text-green-800 font-semibold">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Ready for Interview
                </Badge>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>

      {/* Scores Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Skill Match Percentage */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl shadow p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Skill Match</h3>
            <TrendingUp className="w-5 h-5 text-blue-600" />
          </div>

          <div className="mb-4">
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {matchResult.skillMatchPercentage}%
            </div>
            <p className="text-gray-600 text-sm">{getScoreLabel(matchResult.skillMatchPercentage)} Match</p>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${matchResult.skillMatchPercentage}%` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
              className={`h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-600`}
            />
          </div>

          <div className="mt-4 text-xs text-gray-600">
            <p>
              <span className="font-semibold">{matchResult.breakdown.exactMatches.length}</span> exact
              matches out of <span className="font-semibold">{requiredSkills.length}</span> required
            </p>
          </div>
        </motion.div>

        {/* ATS Compatibility */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">ATS Score</h3>
            <Zap className="w-5 h-5 text-purple-600" />
          </div>

          <div className="mb-4">
            <div className="text-4xl font-bold text-purple-600 mb-2">
              {matchResult.atsScore.toFixed(0)}%
            </div>
            <p className="text-gray-600 text-sm">{getScoreLabel(matchResult.atsScore)} Compatibility</p>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${matchResult.atsScore}%` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
              className="h-full rounded-full bg-gradient-to-r from-purple-600 to-pink-600"
            />
          </div>

          <div className="mt-4 text-xs text-gray-600">
            <p>
              Based on skills, experience, and job requirements alignment
            </p>
          </div>
        </motion.div>
      </div>

      {/* Skill Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl shadow-lg p-8"
      >
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Skill Breakdown</h3>

        <div className="space-y-4">
          {/* Exact Matches */}
          {matchResult.breakdown.exactMatches.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <h4 className="font-semibold text-gray-900">
                  Exact Matches ({matchResult.breakdown.exactMatches.length})
                </h4>
              </div>
              <div className="flex flex-wrap gap-2 ml-7">
                {matchResult.breakdown.exactMatches.map((skill) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="px-4 py-2 bg-green-100 text-green-800 rounded-full font-medium text-sm"
                  >
                    ✓ {skill}
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Category Matches */}
          {matchResult.breakdown.categoryMatches.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <h4 className="font-semibold text-gray-900">
                  Related Skill Matches ({matchResult.breakdown.categoryMatches.length})
                </h4>
              </div>
              <div className="flex flex-wrap gap-2 ml-7">
                {matchResult.breakdown.categoryMatches.map((skill) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium text-sm"
                  >
                    ≈ {skill}
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Missing Skills */}
          {matchResult.breakdown.missingRequiredSkills.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <h4 className="font-semibold text-gray-900">
                  Missing Required Skills ({matchResult.breakdown.missingRequiredSkills.length})
                </h4>
              </div>
              <div className="flex flex-wrap gap-2 ml-7">
                {matchResult.breakdown.missingRequiredSkills.map((skill) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="px-4 py-2 bg-red-100 text-red-800 rounded-full font-medium text-sm"
                  >
                    ✗ {skill}
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Detailed Skills Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl shadow-lg p-8"
      >
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Complete Skills Analysis</h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Skill</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Type</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
              </tr>
            </thead>
            <tbody>
              {skillBreakdown.map((skill, index) => (
                <motion.tr
                  key={skill.skill}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 + index * 0.05 }}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="py-3 px-4">
                    <span className="font-medium text-gray-900">{skill.skill}</span>
                  </td>
                  <td className="py-3 px-4">
                    <Badge
                      variant={skill.required ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {skill.required ? 'Required' : 'Preferred'}
                    </Badge>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      {skill.matched ? (
                        <>
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span className="font-medium text-green-600">
                            {skill.type === 'exact' ? 'Matched' : 'Related'}
                          </span>
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-5 h-5 text-red-600" />
                          <span className="font-medium text-red-600">Missing</span>
                        </>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Recommendations */}
      {matchResult.status !== 'shortlisted' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl border-2 border-amber-200 shadow-lg p-8"
        >
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <AlertCircle className="w-6 h-6 text-amber-600" />
            Recommendations to Improve Match
          </h3>

          <ul className="space-y-3">
            {matchResult.breakdown.missingRequiredSkills.length > 0 && (
              <li className="flex gap-3 text-gray-700">
                <span className="text-amber-600 font-bold">1.</span>
                <span>
                  <strong>Learn missing skills:</strong> Focus on acquiring{' '}
                  <span className="font-semibold text-amber-700">
                    {matchResult.breakdown.missingRequiredSkills.slice(0, 2).join(', ')}
                    {matchResult.breakdown.missingRequiredSkills.length > 2 ? ', and more' : ''}
                  </span>
                </span>
              </li>
            )}
            {requiredExperience > 0 && yearsOfExperience < requiredExperience && (
              <li className="flex gap-3 text-gray-700">
                <span className="text-amber-600 font-bold">2.</span>
                <span>
                  <strong>Gain experience:</strong> The role requires{' '}
                  <span className="font-semibold text-amber-700">
                    {requiredExperience - yearsOfExperience} more years
                  </span>{' '}
                  of experience
                </span>
              </li>
            )}
            <li className="flex gap-3 text-gray-700">
              <span className="text-amber-600 font-bold">3.</span>
              <span>
                <strong>Build projects:</strong> Create projects using the required tech stack to showcase
                your hands-on experience
              </span>
            </li>
            <li className="flex gap-3 text-gray-700">
              <span className="text-amber-600 font-bold">4.</span>
              <span>
                <strong>Certifications:</strong> Pursue relevant certifications to validate your skills
              </span>
            </li>
          </ul>
        </motion.div>
      )}
    </div>
  );
}
