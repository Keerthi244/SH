import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Mic, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { generateSelectionEmail, generateRejectionEmail, sendEmail } from '@/utils/emailService';
import { useAuth } from '@/contexts/AuthContext';
import { calculateFinalScore, getSelectionResult, saveCandidateStatus } from '@/utils/selectionLogic';

interface Question {
  id: number;
  question: string;
  type: 'technical' | 'behavioral';
  expectedDuration: number;
}

const interviewQuestions: Question[] = [
  {
    id: 1,
    question: "Tell us about your experience with Spring Boot and how you've used it in your projects.",
    type: 'technical',
    expectedDuration: 3
  },
  {
    id: 2,
    question: "Describe a challenging problem you solved during your development career. How did you approach it?",
    type: 'behavioral',
    expectedDuration: 4
  },
  {
    id: 3,
    question: "What design patterns have you used? Can you explain the MVC pattern?",
    type: 'technical',
    expectedDuration: 3
  },
  {
    id: 4,
    question: "Tell us about a time when you had to work with a difficult team member. How did you handle it?",
    type: 'behavioral',
    expectedDuration: 3
  },
  {
    id: 5,
    question: "Explain the difference between SQL and NoSQL databases. When would you use each?",
    type: 'technical',
    expectedDuration: 3
  },
];

interface Score {
  technicalScore: number;
  behavioralScore: number;
  communicationScore: number;
  confidenceScore: number;
}

const FinalInterviewPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();

  const [interviewStarted, setInterviewStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Score>({
    technicalScore: 0,
    behavioralScore: 0,
    communicationScore: 0,
    confidenceScore: 0,
  });
  const [isRecording, setIsRecording] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  // Get previous test scores from localStorage
  useEffect(() => {
    const mcqResult = JSON.parse(localStorage.getItem('mcqTestResult') || '{}');
    const codingResult = JSON.parse(localStorage.getItem('codingTestResult') || '{}');
    console.log('Previous scores:', { mcqResult, codingResult });
  }, []);

  const handleStartInterview = () => {
    setInterviewStarted(true);
    toast({
      title: 'Interview Started',
      description: 'Please answer the questions clearly. Your mic will record your responses.',
    });
  };

  const handleAnswerQuestion = () => {
    // Simulate AI evaluation - in production, this would process audio/video
    const technicalBonus = interviewQuestions[currentQuestion].type === 'technical' ? 5 : 0;
    const baseScore = 70 + Math.random() * 30;

    setScores(prev => ({
      ...prev,
      technicalScore: prev.technicalScore + (technicalBonus > 0 ? 15 : 0),
      behavioralScore: prev.behavioralScore + (technicalBonus === 0 ? 12 : 0),
      communicationScore: prev.communicationScore + 10,
      confidenceScore: prev.confidenceScore + (60 + Math.random() * 40) / interviewQuestions.length,
    }));

    if (currentQuestion < interviewQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      toast({
        title: 'Answer Recorded',
        description: 'Moving to next question...',
      });
    } else {
      handleSubmitInterview();
    }
  };

  const calculateCombinedFinalScore = (): number => {
    const mcqResult = JSON.parse(localStorage.getItem('mcqTestResult') || '{}');
    const codingResult = JSON.parse(localStorage.getItem('codingTestResult') || '{}');

    const mcqScore = mcqResult.score || 75;
    const codingScore = codingResult.score || 75;
    const interviewScore = Math.round(
      (scores.technicalScore * 0.4 +
       scores.behavioralScore * 0.3 +
       scores.communicationScore * 0.2 +
       scores.confidenceScore * 0.1) / 100 * 100
    );

    // Use the final selection logic
    const finalScore = calculateFinalScore({
      mcqScore,
      codingScore,
      interviewScore,
    });

    return finalScore;
  };

  const handleSubmitInterview = async () => {
    const final = calculateCombinedFinalScore();
    setFinalScore(final);
    setSubmitted(true);

    localStorage.setItem('interviewScore', JSON.stringify({
      score: final,
      completedAt: new Date().toISOString(),
    }));

    // Get all scores and apply selection logic
    const mcqResult = JSON.parse(localStorage.getItem('mcqTestResult') || '{}');
    const codingResult = JSON.parse(localStorage.getItem('codingTestResult') || '{}');

    const selectionResult = getSelectionResult({
      mcqScore: mcqResult.score,
      codingScore: codingResult.score,
      interviewScore: final,
    });

    saveCandidateStatus(selectionResult);

    toast({
      title: 'Interview Completed!',
      description: `Your score: ${final}%`,
      variant: final >= 90 ? 'default' : 'destructive',
    });

    setTimeout(() => {
      if (selectionResult.selected) {
        handleSelection(final);
      } else {
        handleRejection(final);
      }
    }, 2000);
  };

  const handleSelection = async (score: number) => {
    // Send selection email
    if (user?.email) {
      const emailTemplate = generateSelectionEmail(
        user.fullName || 'Candidate',
        'Java Full Stack Developer',
        'TechCorp Solutions'
      );
      await sendEmail(user.email, emailTemplate);
    }

    // Store selection status
    localStorage.setItem('selectionStatus', JSON.stringify({
      selected: true,
      score,
      selectedAt: new Date().toISOString(),
    }));

    navigate('/selection-result', { state: { selected: true, score, jobTitle: 'Java Full Stack Developer', company: 'TechCorp Solutions' } });
  };

  const handleRejection = async (score: number) => {
    // Send rejection email
    if (user?.email) {
      const emailTemplate = generateRejectionEmail(
        user.fullName || 'Candidate',
        'Java Full Stack Developer',
        'TechCorp Solutions',
        'Final Interview'
      );
      await sendEmail(user.email, emailTemplate);
    }

    // Store rejection status
    localStorage.setItem('selectionStatus', JSON.stringify({
      selected: false,
      score,
      rejectedAt: new Date().toISOString(),
    }));

    navigate('/selection-result', { state: { selected: false, score } });
  };

  if (!interviewStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-6 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Final Interview Round</h1>
          <p className="text-gray-600 mb-8">AI-Powered Evaluation • {interviewQuestions.length} Questions</p>

          <div className="space-y-6 mb-8">
            <h2 className="text-lg font-bold text-gray-900">How It Works</h2>
            <div className="space-y-4">
              {[
                { title: 'Technical Questions', desc: 'Answer questions about your technical expertise' },
                { title: 'Behavioral Questions', desc: 'Share your experience and problem-solving approach' },
                { title: 'AI Analysis', desc: 'Your responses will be analyzed for technical knowledge, communication, and confidence' },
                { title: 'Final Score', desc: 'Combined score from MCQ, Coding, and Interview rounds' },
              ].map((item, i) => (
                <div key={i} className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-900">{item.title}</p>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-4 mb-8 flex gap-3">
            <Mic className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-purple-900">Microphone Required</p>
              <p className="text-purple-800 text-sm">Please ensure your microphone is working before proceeding.</p>
            </div>
          </div>

          <Button
            onClick={handleStartInterview}
            size="lg"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-lg py-6"
          >
            Start Interview
          </Button>
        </motion.div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-6 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-8 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
            className={`w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center ${
              finalScore >= 90 ? 'bg-green-100' : 'bg-red-100'
            }`}
          >
            <span className={`text-4xl font-bold ${finalScore >= 90 ? 'text-green-600' : 'text-red-600'}`}>
              {finalScore}%
            </span>
          </motion.div>

          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {finalScore >= 90 ? '🎉 Congratulations!' : 'Interview Completed'}
          </h1>
          <p className="text-gray-600 mb-8">
            {finalScore >= 90
              ? 'You have been selected! Check your email for next steps.'
              : 'Thank you for your participation. Better luck next time!'}
          </p>

          {/* Score Breakdown */}
          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <h3 className="font-bold text-gray-900 mb-4">Score Breakdown</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Technical', value: scores.technicalScore },
                { label: 'Behavioral', value: scores.behavioralScore },
                { label: 'Communication', value: scores.communicationScore },
                { label: 'Confidence', value: Math.round(scores.confidenceScore) },
              ].map((score, i) => (
                <div key={i} className="text-left">
                  <p className="text-sm text-gray-600">{score.label}</p>
                  <p className="text-xl font-bold text-gray-900">{score.value}%</p>
                </div>
              ))}
            </div>
          </div>

          <Button onClick={() => navigate('/')} size="lg" className="w-full">
            Back to Home
          </Button>
        </motion.div>
      </div>
    );
  }

  const question = interviewQuestions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8 bg-white rounded-2xl shadow p-6"
        >
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Final Interview</h1>
            <p className="text-gray-600">Question {currentQuestion + 1} of {interviewQuestions.length}</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant={isRecording ? 'destructive' : 'secondary'}>
              {isRecording ? '🔴 Recording' : 'Ready'}
            </Badge>
            <div className="text-center p-3 bg-purple-100 rounded-lg">
              <Clock className="w-5 h-5 text-purple-600 mx-auto mb-1" />
              <span className="text-sm font-bold text-purple-600">Speak Now</span>
            </div>
          </div>
        </motion.div>

        {/* Question Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <Badge className="mb-4">
            {question.type === 'technical' ? '🔧 Technical' : '💼 Behavioral'}
          </Badge>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{question.question}</h2>
          <p className="text-gray-600">
            Expected response time: <span className="font-bold">{question.expectedDuration} minutes</span>
          </p>
        </motion.div>

        {/* Response Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <div className="flex flex-col items-center gap-6 py-12">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsRecording(!isRecording)}
              className={`w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl transition-all ${
                isRecording
                  ? 'bg-red-600 hover:bg-red-700 shadow-lg'
                  : 'bg-purple-600 hover:bg-purple-700'
              }`}
            >
              {isRecording ? '⏹' : '🎤'}
            </motion.button>
            <p className="text-gray-600">
              {isRecording ? 'Recording your response...' : 'Click to start recording your answer'}
            </p>
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex gap-4">
          <Button
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
            variant="outline"
            className="flex-1"
          >
            Previous
          </Button>
          <Button
            onClick={handleAnswerQuestion}
            className="flex-1 bg-purple-600 hover:bg-purple-700"
          >
            {currentQuestion === interviewQuestions.length - 1 ? 'Submit Interview' : 'Next Question'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FinalInterviewPage;
