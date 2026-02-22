import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { Briefcase, CheckCircle, Clock, XCircle, AlertCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// Mock jobs database for matching with applications
const jobsDatabase = [
  { id: 1, title: "Java Full Stack Developer", company: "TechCorp Solutions", location: "Bangalore" },
  { id: 2, title: "Python Data Engineer", company: "DataFlow Analytics", location: "Hyderabad" },
  { id: 3, title: "Frontend Developer", company: "PixelCraft", location: "Pune" },
  { id: 4, title: "Backend Node.js Developer", company: "CloudBridge", location: "Chennai" },
  { id: 5, title: "DevOps Engineer", company: "InfraTech", location: "Noida" },
];

interface JobApplication {
  jobId: number;
  userId: string;
  appliedAt: string;
  status: "applied" | "under-review" | "selected" | "rejected";
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "applied":
      return <Clock className="w-5 h-5 text-blue-600" />;
    case "under-review":
      return <AlertCircle className="w-5 h-5 text-yellow-600" />;
    case "selected":
      return <CheckCircle className="w-5 h-5 text-green-600" />;
    case "rejected":
      return <XCircle className="w-5 h-5 text-red-600" />;
    default:
      return <Clock className="w-5 h-5 text-gray-600" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "applied":
      return "bg-blue-50 border-blue-200 text-blue-700";
    case "under-review":
      return "bg-yellow-50 border-yellow-200 text-yellow-700";
    case "selected":
      return "bg-green-50 border-green-200 text-green-700";
    case "rejected":
      return "bg-red-50 border-red-200 text-red-700";
    default:
      return "bg-gray-50 border-gray-200 text-gray-700";
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case "applied":
      return "Applied";
    case "under-review":
      return "Under Review";
    case "selected":
      return "Selected";
    case "rejected":
      return "Rejected";
    default:
      return "Unknown";
  }
};

export default function StudentDashboardPage() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [applications, setApplications] = useState<JobApplication[]>([]);

  useEffect(() => {
    // Load applications from localStorage
    const savedApplications = JSON.parse(localStorage.getItem("jobApplications") || "[]");
    setApplications(savedApplications);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
        <Navbar />
        <div className="container mx-auto px-6 py-20 text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block"
          >
            <Briefcase className="w-12 h-12 text-blue-600" />
          </motion.div>
          <p className="text-gray-600 mt-4">Loading your dashboard...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
        <Navbar />
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Access Denied</h1>
          <p className="text-gray-600 mb-8">Please login to view your dashboard</p>
          <Button onClick={() => navigate("/student-auth")} className="gap-2">
            <ArrowRight className="w-4 h-4" />
            Go to Login
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <Navbar />

      <main className="container mx-auto px-6 py-12">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl shadow-xl p-8 text-white">
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold mb-3"
            >
              Welcome, {user.fullName}! 👋
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-lg text-white/90 max-w-2xl"
            >
              Track your job applications, check application status, and manage your career journey with Shiksha NextGen.
            </motion.p>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"
        >
          {/* Total Applications */}
          <motion.div
            whileHover={{ translateY: -5 }}
            className="bg-white rounded-2xl shadow-lg p-6 border-t-4 border-blue-600"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold mb-2">Total Applications</p>
                <motion.h3
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl font-bold text-gray-900"
                >
                  {applications.length}
                </motion.h3>
              </div>
              <div className="bg-blue-100 p-4 rounded-full">
                <Briefcase className="w-8 h-8 text-blue-600" />
              </div>
            </div>
          </motion.div>

          {/* Applied */}
          <motion.div
            whileHover={{ translateY: -5 }}
            className="bg-white rounded-2xl shadow-lg p-6 border-t-4 border-blue-400"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold mb-2">Applied</p>
                <motion.h3
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl font-bold text-blue-600"
                >
                  {applications.filter(a => a.status === "applied").length}
                </motion.h3>
              </div>
              <div className="bg-blue-100 p-4 rounded-full">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
            </div>
          </motion.div>

          {/* Selected */}
          <motion.div
            whileHover={{ translateY: -5 }}
            className="bg-white rounded-2xl shadow-lg p-6 border-t-4 border-green-600"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold mb-2">Selected</p>
                <motion.h3
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl font-bold text-green-600"
                >
                  {applications.filter(a => a.status === "selected").length}
                </motion.h3>
              </div>
              <div className="bg-green-100 p-4 rounded-full">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </div>
          </motion.div>

          {/* Under Review */}
          <motion.div
            whileHover={{ translateY: -5 }}
            className="bg-white rounded-2xl shadow-lg p-6 border-t-4 border-yellow-600"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold mb-2">Under Review</p>
                <motion.h3
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl font-bold text-yellow-600"
                >
                  {applications.filter(a => a.status === "under-review").length}
                </motion.h3>
              </div>
              <div className="bg-yellow-100 p-4 rounded-full">
                <AlertCircle className="w-8 h-8 text-yellow-600" />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Applications Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Applications</h2>
            <p className="text-gray-600">
              {applications.length === 0
                ? "You haven't applied for any jobs yet. Start exploring opportunities!"
                : `You have ${applications.length} application${applications.length !== 1 ? "s" : ""}`}
            </p>
          </div>

          {applications.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg p-12 text-center"
            >
              <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Briefcase className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No Applications Yet</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Start your job search journey by exploring available opportunities and applying for positions that match your skills.
              </p>
              <Button
                onClick={() => navigate("/jobs")}
                className="bg-gradient-to-r from-blue-600 to-blue-800 gap-2"
              >
                <ArrowRight className="w-4 h-4" />
                Explore Jobs
              </Button>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {applications.map((application, index) => {
                const job = jobsDatabase.find(j => j.id === application.jobId);
                if (!job) return null;

                const appliedDate = new Date(application.appliedAt);
                const formattedDate = appliedDate.toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                });

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    whileHover={{ translateY: -4, boxShadow: "0 20px 40px rgba(37, 99, 235, 0.15)" }}
                    className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-600 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                      {/* Job Info */}
                      <div className="flex-1">
                        <motion.h3
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.4 + index * 0.1 }}
                          className="text-xl font-bold text-gray-900 mb-2"
                        >
                          {job.title}
                        </motion.h3>
                        <div className="flex flex-col gap-2 text-gray-600">
                          <p className="font-semibold text-blue-600">{job.company}</p>
                          <p className="text-sm">{job.location}</p>
                        </div>
                      </div>

                      {/* Date Applied */}
                      <div className="text-center">
                        <p className="text-sm text-gray-600 mb-1">Applied On</p>
                        <p className="font-semibold text-gray-900">{formattedDate}</p>
                      </div>

                      {/* Status */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className={`px-4 py-3 rounded-xl border-2 font-semibold flex items-center gap-2 min-w-[150px] justify-center ${getStatusColor(
                          application.status
                        )}`}
                      >
                        {getStatusIcon(application.status)}
                        {getStatusLabel(application.status)}
                      </motion.div>

                      {/* View Details Button */}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate(`/jobs/${application.jobId}`)}
                        className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 flex items-center gap-2"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Additional Actions */}
        {applications.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-200"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Keep Exploring</h3>
            <p className="text-gray-700 mb-6">
              Apply for more positions to increase your chances of getting selected. Explore job opportunities that match your skills and interests.
            </p>
            <Button
              onClick={() => navigate("/jobs")}
              className="bg-gradient-to-r from-purple-600 to-pink-600 gap-2"
            >
              <ArrowRight className="w-4 h-4" />
              Browse More Jobs
            </Button>
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
}
