import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import {
  Clock,
  Code2,
  Video,
  CheckCircle2,
  AlertCircle,
  Play,
  Copy,
} from 'lucide-react';
import { generateRejectionEmail, sendEmail } from '@/utils/emailService';
import { useAuth } from '@/contexts/AuthContext';

// Coding Problems
const codingProblems = [
  {
    id: 1,
    title: "Find Duplicate in Array",
    difficulty: "Easy",
    timeEstimate: 15,
    description: "Given an array of integers containing n+1 integers where each integer is in the range of 1 to n (inclusive), prove that at least one duplicate number must exist.",
    examples: [
      { input: "[1,3,4,2,2]", output: "2", explanation: "The duplicate is 2" },
      { input: "[3,1,3,4,2]", output: "3", explanation: "The duplicate is 3" },
    ],
    constraints: [
      "1 <= n <= 10^4",
      "1 <= nums[i] <= n",
      "There is always at least one duplicate number",
    ],
    sampleCode: `public int findDuplicate(int[] nums) {
    // Write your code here
    return 0;
}`,
    testCases: [
      { input: "[1,3,4,2,2]", expected: "2" },
      { input: "[3,1,3,4,2]", expected: "3" },
      { input: "[2,5,9,6,4,8,7,7,7,7,1,3]", expected: "7" },
    ],
  },
  {
    id: 2,
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    timeEstimate: 25,
    description: "Given a string s, find the length of the longest substring without repeating characters.",
    examples: [
      { input: '"abcabcbb"', output: "3", explanation: 'The answer is "abc", with the length of 3' },
      { input: '"bbbbb"', output: "1", explanation: 'The answer is "b", with the length of 1' },
    ],
    constraints: [
      "0 <= s.length <= 5 * 10^4",
      "s consists of English letters, digits, symbols and spaces",
    ],
    sampleCode: `public int lengthOfLongestSubstring(String s) {
    // Write your code here
    return 0;
}`,
    testCases: [
      { input: '"abcabcbb"', expected: "3" },
      { input: '"bbbbb"', expected: "1" },
      { input: '" "', expected: "1" },
      { input: '"au"', expected: "2" },
    ],
  },
];

interface CodingSubmission {
  problemId: number;
  code: string;
  testsPassed: number;
  totalTests: number;
  score: number;
}

const CodingTestPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);

  const [currentProblem, setCurrentProblem] = useState(0);
  const [code, setCode] = useState('');
  const [submissions, setSubmissions] = useState<CodingSubmission[]>(
    codingProblems.map(p => ({ problemId: p.id, code: '', testsPassed: 0, totalTests: p.testCases.length, score: 0 }))
  );
  const [timeLeft, setTimeLeft] = useState(45 * 60); // 45 minutes
  const [testStarted, setTestStarted] = useState(false);
  const [webcamAllowed, setWebcamAllowed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [overallScore, setOverallScore] = useState(0);
  const [runningTests, setRunningTests] = useState(false);
  const [testOutput, setTestOutput] = useState<{ passed: number; total: number }>({ passed: 0, total: 0 });

  // Request webcam
  useEffect(() => {
    const requestWebcam = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setWebcamAllowed(true);
      } catch (error) {
        console.warn('Webcam denied:', error);
      }
    };
    requestWebcam();
    return () => {
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, []);

  // Timer
  useEffect(() => {
    if (!testStarted || submitted) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [testStarted, submitted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleRunTests = async () => {
    setRunningTests(true);
    // Simulate test execution
    await new Promise(resolve => setTimeout(resolve, 1500));

    const problem = codingProblems[currentProblem];
    // Mock evaluation: random pass rate
    const testsPassed = Math.floor(Math.random() * (problem.testCases.length + 1));
    const score = Math.round((testsPassed / problem.testCases.length) * 100);

    const updated = [...submissions];
    updated[currentProblem] = {
      ...updated[currentProblem],
      code,
      testsPassed,
      totalTests: problem.testCases.length,
      score,
    };
    setSubmissions(updated);
    setTestOutput({ passed: testsPassed, total: problem.testCases.length });

    toast({
      title: `Tests Complete`,
      description: `${testsPassed}/${problem.testCases.length} test cases passed`,
      variant: testsPassed === problem.testCases.length ? 'default' : 'destructive',
    });

    setRunningTests(false);
  };

  const handleAutoSubmit = async () => {
    const finalScore = Math.round(
      submissions.reduce((sum, sub) => sum + sub.score, 0) / submissions.length
    );
    setOverallScore(finalScore);
    setSubmitted(true);

    localStorage.setItem('codingTestResult', JSON.stringify({
      score: finalScore,
      completedAt: new Date().toISOString(),
      autoSubmitted: true,
    }));

    toast({
      title: "Time's Up!",
      description: `Your test has been auto-submitted. Score: ${finalScore}%`,
      variant: finalScore >= 70 ? 'default' : 'destructive',
    });

    setTimeout(() => {
      if (finalScore >= 70) {
        navigate('/final-interview');
      } else {
        handleRejection(finalScore);
      }
    }, 2000);
  };

  const handleSubmitTest = () => {
    const finalScore = Math.round(
      submissions.reduce((sum, sub) => sum + sub.score, 0) / submissions.length
    );
    setOverallScore(finalScore);
    setSubmitted(true);

    localStorage.setItem('codingTestResult', JSON.stringify({
      score: finalScore,
      completedAt: new Date().toISOString(),
      autoSubmitted: false,
    }));

    toast({
      title: 'Test Submitted',
      description: `Final Score: ${finalScore}%`,
      variant: finalScore >= 70 ? 'default' : 'destructive',
    });
  };

  const handleRejection = async (score: number) => {
    if (user?.email) {
      const emailTemplate = generateRejectionEmail(
        user.fullName || 'Candidate',
        'Java Full Stack Developer',
        'TechCorp Solutions',
        'Coding Test'
      );
      await sendEmail(user.email, emailTemplate);
    }
    navigate('/');
  };

  if (!testStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Coding Test</h1>
          <p className="text-gray-600 mb-8">{codingProblems.length} Problems • 45 Minutes</p>

          <div className="mb-8 bg-gray-100 rounded-xl overflow-hidden aspect-video flex items-center justify-center">
            {webcamAllowed ? (
              <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
            ) : (
              <div className="flex flex-col items-center gap-3">
                <Video className="w-12 h-12 text-gray-400" />
                <p className="text-gray-600">Webcam unavailable</p>
              </div>
            )}
          </div>

          <div className="space-y-4 mb-8">
            <h2 className="font-bold text-gray-900">Instructions</h2>
            {[
              "You have 45 minutes to solve 2 coding problems",
              "Write optimized and clean code",
              "Pass all test cases to score 100%",
              "Your webcam and screen will be monitored",
              "Score ≥ 70% to proceed to Final Interview",
            ].map((inst, i) => (
              <div key={i} className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-gray-700">{inst}</p>
              </div>
            ))}
          </div>

          <Button
            onClick={() => setTestStarted(true)}
            size="lg"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg py-6"
          >
            Start Coding Test
          </Button>
        </motion.div>
      </div>
    );
  }

  const problem = codingProblems[currentProblem];
  const submission = submissions[currentProblem];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 bg-white rounded-2xl shadow p-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Coding Test</h1>
            <p className="text-gray-600">Problem {currentProblem + 1} of {codingProblems.length}</p>
          </div>
          <div className="flex items-center gap-6">
            <div className={`text-center p-4 rounded-xl ${timeLeft <= 600 ? 'bg-red-100' : 'bg-blue-100'}`}>
              <Clock className={`w-6 h-6 ${timeLeft <= 600 ? 'text-red-600' : 'text-blue-600'} mx-auto mb-2`} />
              <div className={`text-2xl font-bold ${timeLeft <= 600 ? 'text-red-600' : 'text-blue-600'}`}>
                {formatTime(timeLeft)}
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-green-100 rounded-lg">
              <Video className="w-4 h-4 text-green-600" />
              <span className="text-sm font-semibold text-green-700">Proctored</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Problem Statement */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-lg p-8 max-h-[80vh] overflow-y-auto"
          >
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-3">
                <Code2 className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900">{problem.title}</h2>
              </div>
              <Badge variant={problem.difficulty === 'Easy' ? 'secondary' : 'destructive'}>
                {problem.difficulty}
              </Badge>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-gray-900 mb-2">Description</h3>
                <p className="text-gray-700">{problem.description}</p>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-3">Examples</h3>
                <div className="space-y-3">
                  {problem.examples.map((ex, i) => (
                    <div key={i} className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                      <p className="text-sm"><strong>Input:</strong> {ex.input}</p>
                      <p className="text-sm"><strong>Output:</strong> {ex.output}</p>
                      <p className="text-sm text-gray-600"><strong>Explanation:</strong> {ex.explanation}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-2">Constraints</h3>
                <ul className="space-y-1">
                  {problem.constraints.map((c, i) => (
                    <li key={i} className="text-sm text-gray-700">• {c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Code Editor */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-6"
          >
            {/* Code Input */}
            <div className="bg-white rounded-2xl shadow-lg p-6 flex-1 flex flex-col">
              <h3 className="font-bold text-gray-900 mb-4">Write your solution</h3>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={problem.sampleCode}
                className="flex-1 p-4 bg-gray-50 border border-gray-200 rounded-lg font-mono text-sm resize-none focus:outline-none focus:border-blue-500"
              />
              <div className="flex gap-3 mt-4">
                <Button
                  onClick={handleRunTests}
                  disabled={runningTests || !code.trim()}
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  <Play className="w-4 h-4 mr-2" />
                  {runningTests ? 'Running...' : 'Run Tests'}
                </Button>
                <Button
                  onClick={() => navigator.clipboard.writeText(code)}
                  variant="outline"
                  disabled={!code.trim()}
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Test Results */}
            {testOutput.total > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`bg-white rounded-2xl shadow-lg p-6 ${testOutput.passed === testOutput.total ? 'border-2 border-green-500' : 'border-2 border-orange-500'}`}
              >
                <h3 className="font-bold text-gray-900 mb-3">Test Results</h3>
                <div className="text-3xl font-bold mb-2">
                  <span className={testOutput.passed === testOutput.total ? 'text-green-600' : 'text-orange-600'}>
                    {testOutput.passed}/{testOutput.total}
                  </span>
                  <span className="text-gray-600"> passed</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-green-600 transition-all"
                    style={{ width: `${(testOutput.passed / testOutput.total) * 100}%` }}
                  />
                </div>
                <p className="text-sm text-gray-600 mt-3">
                  {testOutput.passed === testOutput.total
                    ? '✓ All tests passed! Submit your solution.'
                    : `${testOutput.total - testOutput.passed} test(s) failed. Try again.`}
                </p>
              </motion.div>
            )}

            {/* Navigation */}
            <div className="flex gap-3">
              <Button
                onClick={() => {
                  setCode('');
                  setTestOutput({ passed: 0, total: 0 });
                  setCurrentProblem(Math.max(0, currentProblem - 1));
                }}
                disabled={currentProblem === 0}
                variant="outline"
                className="flex-1"
              >
                Previous Problem
              </Button>
              {currentProblem === codingProblems.length - 1 ? (
                <Button
                  onClick={handleSubmitTest}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                >
                  Submit All
                </Button>
              ) : (
                <Button
                  onClick={() => {
                    setCode('');
                    setTestOutput({ passed: 0, total: 0 });
                    setCurrentProblem(currentProblem + 1);
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  Next Problem
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CodingTestPage;
