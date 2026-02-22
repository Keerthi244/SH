import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface LocationState {
  selected: boolean;
  score: number;
  jobTitle?: string;
  company?: string;
}

export default function SelectionResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as LocationState || { selected: false, score: 0 };

  return (
    <div className={`min-h-screen bg-gradient-to-br flex items-center justify-center p-6 ${
      state.selected
        ? 'from-green-50 to-emerald-50'
        : 'from-red-50 to-orange-50'
    }`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-8 text-center"
      >
        {state.selected ? (
          <>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 }}
              className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle2 className="w-16 h-16 text-green-600" />
            </motion.div>

            <h1 className="text-4xl font-bold text-green-900 mb-4">
              🎉 Congratulations! You are Selected!
            </h1>
            <p className="text-gray-600 mb-8 text-lg">
              Your final score: <span className="font-bold text-green-600">{state.score}%</span>
            </p>

            <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 mb-8 text-left">
              <h3 className="font-bold text-green-900 mb-4">What's Next?</h3>
              <ul className="space-y-3">
                {[
                  'Check your email for the official offer letter',
                  'Complete your onboarding documentation',
                  'Schedule your joining date with HR',
                  'Prepare for orientation and team introduction',
                ].map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-green-600 font-bold">{i + 1}.</span>
                    <span className="text-green-800">{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-gray-600 mb-8">
              <strong>Position:</strong> {state.jobTitle || 'Java Full Stack Developer'}<br />
              <strong>Company:</strong> {state.company || 'TechCorp Solutions'}
            </p>

            <div className="flex flex-col gap-3">
              <Button
                onClick={() => navigate('/dashboard')}
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white text-lg py-6"
              >
                Go to Dashboard
              </Button>
              <Button onClick={() => navigate('/')} variant="outline" size="lg" className="text-lg py-6">
                Back to Home
              </Button>
            </div>
          </>
        ) : (
          <>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 }}
              className="w-24 h-24 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6"
            >
              <AlertCircle className="w-16 h-16 text-red-600" />
            </motion.div>

            <h1 className="text-4xl font-bold text-red-900 mb-4">
              Thank You for Your Participation
            </h1>
            <p className="text-gray-600 mb-8 text-lg">
              Your final score: <span className="font-bold text-red-600">{state.score}%</span>
            </p>

            <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-6 mb-8 text-left">
              <h3 className="font-bold text-orange-900 mb-4">Feedback for Improvement</h3>
              <ul className="space-y-2 text-orange-800">
                <li>• Focus on strengthening core data structures and algorithms</li>
                <li>• Practice coding problems on LeetCode or HackerRank</li>
                <li>• Build real-world projects to gain hands-on experience</li>
                <li>• Work on communication and technical presentation skills</li>
                <li>• Consider pursuing relevant certifications</li>
              </ul>
            </div>

            <p className="text-gray-600 mb-8">
              We encourage you to apply again for future opportunities. Keep improving and we'd love to see you succeed!
            </p>

            <div className="flex flex-col gap-3">
              <Button
                onClick={() => navigate('/placement')}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white text-lg py-6"
              >
                View More Opportunities
              </Button>
              <Button onClick={() => navigate('/')} variant="outline" size="lg" className="text-lg py-6">
                Back to Home
              </Button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
