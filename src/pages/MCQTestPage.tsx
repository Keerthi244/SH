import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  Video,
  MapPin,
  ShieldAlert,
} from 'lucide-react';
import { generateRejectionEmail, sendEmail } from '@/utils/emailService';
import { useAuth } from '@/contexts/AuthContext';

// MCQ Questions Database
const mcqQuestions = [
  {
    id: 1,
    question: "Which of the following is not a SOLID principle?",
    options: [
      "Single Responsibility Principle",
      "Open/Closed Principle",
      "Liskov Substitution Principle",
      "Digital Principle"
    ],
    correctAnswer: 3,
    category: "Design Patterns"
  },
  {
    id: 2,
    question: "What is the time complexity of searching in a balanced Binary Search Tree?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    correctAnswer: 1,
    category: "DSA"
  },
  {
    id: 3,
    question: "Which Spring Boot annotation is used to mark a class as a REST controller?",
    options: ["@Controller", "@RestController", "@Service", "@Repository"],
    correctAnswer: 1,
    category: "Spring Boot"
  },
  {
    id: 4,
    question: "What is the default scope of a bean in Spring?",
    options: ["Prototype", "Singleton", "Request", "Session"],
    correctAnswer: 1,
    category: "Spring"
  },
  {
    id: 5,
    question: "Which of the following is used to create an immutable object in Java?",
    options: [
      "Make all fields public",
      "Make all fields private and final",
      "Use the @Immutable annotation",
      "Extend the Immutable class"
    ],
    correctAnswer: 1,
    category: "Java"
  },
  {
    id: 6,
    question: "What does REST stand for?",
    options: [
      "Representational State Transfer",
      "Remote Enabled State Transfer",
      "Resource Enabled State Transfer",
      "Representational System Transfer"
    ],
    correctAnswer: 0,
    category: "API Design"
  },
  {
    id: 7,
    question: "Which HTTP method is idempotent?",
    options: ["POST", "PUT", "DELETE", "All of the above"],
    correctAnswer: 2,
    category: "HTTP"
  },
  {
    id: 8,
    question: "What is the purpose of Spring AOP?",
    options: [
      "Application Object Programming",
      "Aspect-Oriented Programming",
      "Aggregate-Oriented Programming",
      "Advanced Object Programming"
    ],
    correctAnswer: 1,
    category: "Spring"
  },
  {
    id: 9,
    question: "Which design pattern is used to create a database connection pool?",
    options: ["Singleton", "Factory", "Prototype", "Builder"],
    correctAnswer: 0,
    category: "Design Patterns"
  },
  {
    id: 10,
    question: "What is the output of: System.out.println(10 / 3);",
    options: ["3.333...", "3.0", "3", "Error"],
    correctAnswer: 2,
    category: "Java Basics"
  },
  {
    id: 11,
    question: "Which collection type maintains insertion order in Java?",
    options: ["HashSet", "TreeSet", "LinkedHashSet", "HashMap"],
    correctAnswer: 2,
    category: "Java Collections"
  },
  {
    id: 12,
    question: "What is the difference between HashMap and Hashtable?",
    options: [
      "HashMap is synchronized, Hashtable is not",
      "Hashtable is synchronized, HashMap is not",
      "No difference",
      "HashMap stores keys only"
    ],
    correctAnswer: 1,
    category: "Java Collections"
  },
  {
    id: 13,
    question: "Which keyword is used to handle exceptions in Java?",
    options: ["handle", "catch", "try", "throw"],
    correctAnswer: 1,
    category: "Exception Handling"
  },
  {
    id: 14,
    question: "What is the role of the @Transactional annotation in Spring?",
    options: [
      "Mark a class as transactional",
      "Enable transaction management for a method/class",
      "Define transaction properties",
      "All of the above"
    ],
    correctAnswer: 3,
    category: "Spring"
  },
  {
    id: 15,
    question: "Which of the following is not a REST constraint?",
    options: [
      "Client-Server Architecture",
      "Cacheability",
      "Strict Type System",
      "Statelessness"
    ],
    correctAnswer: 2,
    category: "REST"
  },
  {
    id: 16,
    question: "What is the use of @PathVariable in Spring?",
    options: [
      "To bind method parameters to URI template variables",
      "To bind query parameters",
      "To bind request body",
      "To bind headers"
    ],
    correctAnswer: 0,
    category: "Spring Boot"
  },
  {
    id: 17,
    question: "Which data structure is used to implement a call stack?",
    options: ["Queue", "Stack", "LinkedList", "Tree"],
    correctAnswer: 1,
    category: "DSA"
  },
  {
    id: 18,
    question: "What is the time complexity of bubble sort in the worst case?",
    options: ["O(n)", "O(n log n)", "O(n²)", "O(2^n)"],
    correctAnswer: 2,
    category: "Algorithms"
  },
  {
    id: 19,
    question: "What does ORM stand for?",
    options: [
      "Object Relational Mapping",
      "Object Reference Model",
      "Operational Relationship Model",
      "Output Resource Manager"
    ],
    correctAnswer: 0,
    category: "Database"
  },
  {
    id: 20,
    question: "Which of the following is a relational database?",
    options: ["MongoDB", "MySQL", "Redis", "Elasticsearch"],
    correctAnswer: 1,
    category: "Database"
  },
  {
    id: 21,
    question: "What is normalization in database design?",
    options: [
      "Converting to uppercase",
      "Reducing data redundancy and dependency",
      "Encrypting data",
      "Compressing data"
    ],
    correctAnswer: 1,
    category: "Database Design"
  },
  {
    id: 22,
    question: "Which of the following is a NoSQL database?",
    options: ["PostgreSQL", "MongoDB", "Oracle", "SQL Server"],
    correctAnswer: 1,
    category: "Database"
  },
  {
    id: 23,
    question: "What is the purpose of an API Gateway?",
    options: [
      "Store API data",
      "Route client requests to appropriate services",
      "Encrypt API responses",
      "Create API documentation"
    ],
    correctAnswer: 1,
    category: "Microservices"
  },
  {
    id: 24,
    question: "Which architectural pattern separates concerns into different tiers?",
    options: ["Monolithic", "Layered Architecture", "Microservices", "Serverless"],
    correctAnswer: 1,
    category: "Architecture"
  },
  {
    id: 25,
    question: "What is the main advantage of using Docker?",
    options: [
      "Reduces code size",
      "Ensures consistency across different environments",
      "Increases CPU speed",
      "Reduces memory usage"
    ],
    correctAnswer: 1,
    category: "DevOps"
  },
  {
    id: 26,
    question: "Which command is used to start a Docker container?",
    options: ["docker run", "docker create", "docker build", "docker exec"],
    correctAnswer: 0,
    category: "Docker"
  },
  {
    id: 27,
    question: "What is CI/CD in DevOps?",
    options: [
      "Code Integration / Code Deployment",
      "Continuous Integration / Continuous Deployment",
      "Computer Interface / Computer Design",
      "Code Interface / Code Design"
    ],
    correctAnswer: 1,
    category: "DevOps"
  },
  {
    id: 28,
    question: "Which of the following is a version control system?",
    options: ["GitHub", "Git", "GitLab", "All of the above"],
    correctAnswer: 3,
    category: "Tools"
  },
  {
    id: 29,
    question: "What is the purpose of unit testing?",
    options: [
      "Test the entire application",
      "Test individual components or functions",
      "Test the database",
      "Test the user interface"
    ],
    correctAnswer: 1,
    category: "Testing"
  },
  {
    id: 30,
    question: "Which testing framework is commonly used in Java?",
    options: ["Jest", "Mocha", "JUnit", "Jasmine"],
    correctAnswer: 2,
    category: "Testing"
  },
];

interface Answer {
  questionId: number;
  selectedOption: number | null;
}

const MCQTestPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>(
    mcqQuestions.map(q => ({ questionId: q.id, selectedOption: null }))
  );
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes in seconds
  const [testStarted, setTestStarted] = useState(false);
  const [webcamAllowed, setWebcamAllowed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isAutoSubmitted, setIsAutoSubmitted] = useState(false);

  // Request webcam access
  useEffect(() => {
    const requestWebcam = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setWebcamAllowed(true);
      } catch (error) {
        console.warn('Webcam access denied:', error);
        setWebcamAllowed(false);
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

  // Timer countdown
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

  // Calculate score
  const calculateScore = (testAnswers: Answer[]): number => {
    let correct = 0;
    testAnswers.forEach(answer => {
      const question = mcqQuestions.find(q => q.id === answer.questionId);
      if (question && answer.selectedOption === question.correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / mcqQuestions.length) * 100);
  };

  // Handle answer selection
  const handleAnswerSelect = (optionIndex: number) => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentQuestion].selectedOption = optionIndex;
    setAnswers(updatedAnswers);
  };

  // Handle auto submit on timeout
  const handleAutoSubmit = async () => {
    setIsAutoSubmitted(true);
    const finalScore = calculateScore(answers);
    setScore(finalScore);
    setSubmitted(true);

    // Store test result
    const testResult = {
      type: 'mcq',
      score: finalScore,
      totalQuestions: mcqQuestions.length,
      completedAt: new Date().toISOString(),
      autoSubmitted: true,
    };
    localStorage.setItem('mcqTestResult', JSON.stringify(testResult));

    toast({
      title: 'Time\'s Up!',
      description: `Your test has been auto-submitted. Score: ${finalScore}%`,
      variant: finalScore >= 70 ? 'default' : 'destructive',
    });

    // Auto redirect after 2 seconds
    setTimeout(() => {
      if (finalScore >= 70) {
        navigate('/coding-test');
      } else {
        handleRejection(finalScore);
      }
    }, 2000);
  };

  // Handle manual submit
  const handleSubmitTest = () => {
    const finalScore = calculateScore(answers);
    setScore(finalScore);
    setSubmitted(true);

    const testResult = {
      type: 'mcq',
      score: finalScore,
      totalQuestions: mcqQuestions.length,
      completedAt: new Date().toISOString(),
      autoSubmitted: false,
    };
    localStorage.setItem('mcqTestResult', JSON.stringify(testResult));

    toast({
      title: 'Test Submitted',
      description: `Your score: ${finalScore}%`,
      variant: finalScore >= 70 ? 'default' : 'destructive',
    });
  };

  // Handle rejection
  const handleRejection = async (finalScore: number) => {
    // Send rejection email
    if (user?.email) {
      const emailTemplate = generateRejectionEmail(
        user.fullName || 'Candidate',
        'Java Full Stack Developer',
        'TechCorp Solutions',
        'MCQ Test'
      );
      await sendEmail(user.email, emailTemplate);
    }

    navigate('/');
  };

  // Format time
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!testStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-8"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-3">MCQ Test - Java Full Stack</h1>
            <p className="text-gray-600">30 Questions • 30 Minutes • Multiple Choice</p>
          </div>

          {/* Webcam Preview */}
          <div className="mb-8 bg-gray-100 rounded-xl overflow-hidden aspect-video flex items-center justify-center">
            {webcamAllowed ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center gap-3">
                <Video className="w-12 h-12 text-gray-400" />
                <p className="text-gray-600">Webcam access denied or unavailable</p>
              </div>
            )}
          </div>

          {/* Instructions */}
          <div className="space-y-4 mb-8">
            <h2 className="text-lg font-bold text-gray-900">Test Instructions</h2>
            <div className="space-y-2">
              {[
                "You have 30 minutes to complete 30 MCQ questions",
                "Your webcam will be monitored throughout the test",
                "Each question has 4 options - select the correct one",
                "You cannot go back to previous questions",
                "The test will auto-submit when time runs out",
                "Score ≥ 70% to proceed to the Coding Test",
              ].map((instruction, i) => (
                <div key={i} className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">{instruction}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Warnings */}
          <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-4 mb-8 flex gap-3">
            <ShieldAlert className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-orange-900">Important</p>
              <p className="text-orange-800 text-sm">
                This is a proctored test. Your webcam will be recorded for integrity verification. By proceeding, you agree to the test terms.
              </p>
            </div>
          </div>

          {/* Start Button */}
          <Button
            onClick={() => setTestStarted(true)}
            size="lg"
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-lg py-6"
          >
            Start Test
          </Button>
        </motion.div>
      </div>
    );
  }

  const question = mcqQuestions[currentQuestion];
  const currentAnswer = answers[currentQuestion];
  const answeredCount = answers.filter(a => a.selectedOption !== null).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8 bg-white rounded-2xl shadow p-6"
        >
          <div>
            <h1 className="text-2xl font-bold text-gray-900">MCQ Test</h1>
            <p className="text-gray-600">Question {currentQuestion + 1} of {mcqQuestions.length}</p>
          </div>

          <div className="flex items-center gap-6">
            {/* Timer */}
            <div className={`text-center p-4 rounded-xl ${timeLeft <= 300 ? 'bg-red-100' : 'bg-blue-100'}`}>
              <Clock className={`w-6 h-6 ${timeLeft <= 300 ? 'text-red-600' : 'text-blue-600'} mx-auto mb-2`} />
              <div className={`text-2xl font-bold ${timeLeft <= 300 ? 'text-red-600' : 'text-blue-600'}`}>
                {formatTime(timeLeft)}
              </div>
              <p className="text-xs text-gray-600">Time Left</p>
            </div>

            {/* Webcam Indicator */}
            <div className="flex items-center gap-2 px-4 py-2 bg-green-100 rounded-lg">
              <Video className="w-4 h-4 text-green-600" />
              <span className="text-sm font-semibold text-green-700">Webcam Active</span>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Question Area */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white rounded-2xl shadow-lg p-8"
              >
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  {question.question}
                </h2>

                {/* Options */}
                <div className="space-y-3 mb-8">
                  {question.options.map((option, index) => (
                    <motion.button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      whileHover={{ x: 4 }}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                        currentAnswer.selectedOption === index
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 bg-gray-50 hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                            currentAnswer.selectedOption === index
                              ? 'border-blue-600 bg-blue-600'
                              : 'border-gray-300'
                          }`}
                        >
                          {currentAnswer.selectedOption === index && (
                            <div className="w-2 h-2 bg-white rounded-full" />
                          )}
                        </div>
                        <span className="font-medium text-gray-900">{option}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>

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
                  {currentQuestion === mcqQuestions.length - 1 ? (
                    <Button
                      onClick={handleSubmitTest}
                      className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                      Submit Test
                    </Button>
                  ) : (
                    <Button
                      onClick={() => setCurrentQuestion(currentQuestion + 1)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700"
                    >
                      Next
                    </Button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Question Navigator Sidebar */}
          <div className="bg-white rounded-2xl shadow-lg p-6 h-fit sticky top-6">
            <h3 className="font-bold text-gray-900 mb-4 text-sm">Questions ({answeredCount}/{mcqQuestions.length})</h3>
            <div className="grid grid-cols-5 gap-2">
              {mcqQuestions.map((q, index) => (
                <motion.button
                  key={q.id}
                  onClick={() => setCurrentQuestion(index)}
                  whileHover={{ scale: 1.05 }}
                  className={`aspect-square rounded-lg font-bold text-sm flex items-center justify-center transition-all ${
                    currentQuestion === index
                      ? 'bg-blue-600 text-white shadow-lg'
                      : answers[index].selectedOption !== null
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {index + 1}
                </motion.button>
              ))}
            </div>

            {/* Progress */}
            <div className="mt-6 pt-6 border-t">
              <p className="text-xs text-gray-600 mb-2">Progress</p>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(answeredCount / mcqQuestions.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                  className="h-full bg-gradient-to-r from-blue-600 to-cyan-600"
                />
              </div>
              <p className="text-xs text-gray-600 mt-2 text-center font-semibold">
                {answeredCount} / {mcqQuestions.length} Answered
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MCQTestPage;
