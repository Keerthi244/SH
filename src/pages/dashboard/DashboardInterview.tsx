import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import {
  ShieldAlert,
  Radio,
  Zap,
  CheckCircle2,
  Lock,
  Eye,
  BarChart3,
  Clock,
  Code2,
  MessageSquare,
} from "lucide-react";

interface Step {
  id: number;
  title: string;
  description: string;
  duration: string;
  icon: React.ReactNode;
}

const steps: Step[] = [
  {
    id: 1,
    title: "MCQ Test",
    description: "30 multiple choice questions covering Java, Full Stack concepts",
    duration: "30 minutes",
    icon: <BarChart3 className="w-6 h-6" />,
  },
  {
    id: 2,
    title: "Coding Test",
    description: "2 coding problems with real-time compiler and AI monitoring",
    duration: "45 minutes",
    icon: <Code2 className="w-6 h-6" />,
  },
  {
    id: 3,
    title: "AI/HR Interview",
    description: "Behavioral and technical questions with AI evaluation",
    duration: "30 minutes",
    icon: <MessageSquare className="w-6 h-6" />,
  },
];

const DashboardInterview = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [paymentProcessed, setPaymentProcessed] = useState(false);

  const handlePayment = async () => {
    setLoading(true);
    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setPaymentProcessed(true);

      toast({
        title: "Payment Successful! 🎉",
        description: "You can now proceed to the MCQ test.",
        variant: "default",
      });

      // Redirect to MCQ test after a brief delay
      setTimeout(() => {
        navigate("/mcq-test");
      }, 1000);
    } catch (error) {
      toast({
        title: "Payment Failed",
        description: "Unable to process payment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Assessment & Hiring Process</h1>
        <p className="text-gray-600 text-lg">
          Complete the evaluation to showcase your skills and get selected
        </p>
      </motion.div>

      {/* Payment Explanation Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl border-2 border-blue-200 p-8 shadow-lg"
      >
        <div className="max-w-4xl">
          <div className="flex items-start gap-4 mb-8">
            <div className="p-3 rounded-2xl bg-blue-600 text-white flex-shrink-0">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Assessment Fee Explanation</h2>
              <p className="text-gray-700">
                To ensure commitment and maintain test integrity, a refundable assessment processing fee is required.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 mb-6">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">₹499 Assessment Fee Covers:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Feature 1: Proctoring System */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex gap-3 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl"
                >
                  <Eye className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900">Proctoring System</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Webcam monitoring to ensure test authenticity and prevent cheating
                    </p>
                  </div>
                </motion.div>

                {/* Feature 2: AI Monitoring */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 }}
                  className="flex gap-3 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl"
                >
                  <Zap className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900">AI Monitoring</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Intelligent analysis of test behavior and code quality evaluation
                    </p>
                  </div>
                </motion.div>

                {/* Feature 3: Evaluation Processing */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex gap-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl"
                >
                  <BarChart3 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900">Evaluation Processing</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Comprehensive assessment of technical skills and problem-solving ability
                    </p>
                  </div>
                </motion.div>

                {/* Feature 4: Shortlisting Operations */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45 }}
                  className="flex gap-3 p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl"
                >
                  <CheckCircle2 className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900">Shortlisting Operations</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Advanced matching algorithm to identify top candidates for final rounds
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Security & Benefits */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Why This Fee?</h3>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <ShieldAlert className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    <strong>Ensures Fair Assessment:</strong> Prevents cheating and maintains exam integrity
                  </span>
                </li>
                <li className="flex gap-3">
                  <Radio className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    <strong>Advanced Proctoring:</strong> Real-time monitoring with AI-powered verification
                  </span>
                </li>
                <li className="flex gap-3">
                  <Clock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    <strong>Quick Processing:</strong> Results evaluated within 24 hours of submission
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-center"
          >
            <Button
              onClick={handlePayment}
              disabled={loading || paymentProcessed}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-lg px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {loading ? "Processing Payment..." : paymentProcessed ? "Proceeding..." : "Pay ₹499 & Start Assessment"}
            </Button>
            <p className="text-gray-600 text-sm mt-4">
              Secure payment powered by Razorpay. Your payment is protected.
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Assessment Steps Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Assessment Stages</h2>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{ x: 4 }}
            >
              <Card className="hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    {/* Step Number Circle */}
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white font-bold text-lg">
                        {index + 1}
                      </div>
                    </div>

                    {/* Step Details */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="text-blue-600">{step.icon}</div>
                        <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                      </div>
                      <p className="text-gray-600 mb-3">{step.description}</p>
                      <Badge variant="outline" className="gap-2">
                        <Clock className="w-3 h-3" />
                        {step.duration}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Final Details */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-8 p-6 bg-green-50 border-2 border-green-200 rounded-xl"
        >
          <div className="flex gap-3 items-start">
            <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Success Criteria</h3>
              <p className="text-gray-700">
                If you score ≥ 90% across all rounds, you will be <strong>selected for the position</strong>. A
                congratulatory email will be sent with next steps and offer details.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default DashboardInterview;
