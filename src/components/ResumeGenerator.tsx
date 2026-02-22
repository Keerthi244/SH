import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Share2, Edit2, X, Sparkles, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { generateResumePDF } from "@/utils/resumePDF";

interface ResumeData {
  name: string;
  email: string;
  phone: string;
  skills: string[];
  yearsOfExperience: string;
  experience: "fresher" | "experienced";
}

interface ATSScore {
  score: number;
  grade: "A" | "B" | "C" | "D";
  issues: string[];
  suggestions: string[];
}

interface ResumeGeneratorProps {
  data: ResumeData;
  onClose: () => void;
}

// Calculate ATS Score
const calculateATSScore = (data: ResumeData): ATSScore => {
  let score = 100;
  const issues: string[] = [];
  const suggestions: string[] = [];

  // Check name
  if (!data.name || data.name.split(" ").length < 2) {
    score -= 10;
    issues.push("Full name with first and last name recommended");
  }

  // Check email format
  if (!data.email.includes("@")) {
    score -= 15;
    issues.push("Invalid email format");
  } else if (!data.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    score -= 10;
    issues.push("Email format could be improved");
  }

  // Check phone
  if (!data.phone || data.phone.replace(/\D/g, "").length < 10) {
    score -= 10;
    issues.push("Valid phone number required");
  }

  // Check skills
  if (data.skills.length === 0) {
    score -= 20;
    issues.push("Add relevant technical skills");
    suggestions.push("Include 5-10 relevant technical skills from the job description");
  } else if (data.skills.length < 3) {
    score -= 10;
    issues.push("Minimum 3-5 skills recommended");
    suggestions.push("Add more technical skills to improve ATS compatibility");
  }

  // Check experience
  if (data.experience === "experienced" && !data.yearsOfExperience) {
    score -= 15;
    issues.push("Years of experience required for experienced profile");
  }

  // Check for ATS-friendly keywords
  const atsKeywords = [
    "developed",
    "implemented",
    "managed",
    "designed",
    "created",
    "improved",
    "optimized",
    "led",
  ];
  const hasActionVerbs = atsKeywords.some(keyword =>
    `${data.skills.join(" ")} ${data.experience}`.toLowerCase().includes(keyword)
  );

  if (!hasActionVerbs) {
    score -= 5;
    suggestions.push(
      "Use action verbs (developed, implemented, managed, designed) in descriptions"
    );
  }

  // Ensure score doesn't go negative
  score = Math.max(0, score);

  // Determine grade
  let grade: "A" | "B" | "C" | "D";
  if (score >= 90) grade = "A";
  else if (score >= 75) grade = "B";
  else if (score >= 60) grade = "C";
  else grade = "D";

  return { score, grade, issues, suggestions };
};

export default function ResumeGenerator({
  data,
  onClose,
}: ResumeGeneratorProps) {
  const [atsScore, setATSScore] = useState<ATSScore | null>(null);
  const [activeTab, setActiveTab] = useState<"preview" | "ats">("preview");
  const [downloading, setDownloading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setATSScore(calculateATSScore(data));
  }, [data]);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const result = await generateResumePDF(data);
      if (result.success) {
        toast({
          title: "Resume Downloaded",
          description: "Your professional resume has been downloaded successfully",
        });
      } else {
        toast({
          title: "Download Failed",
          description: result.message,
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error downloading resume:', error);
      toast({
        title: "Download Failed",
        description: "Failed to generate PDF. Please try again.",
        variant: "destructive",
      });
    } finally {
      setDownloading(false);
    }
  };

  if (!atsScore) return null;

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A":
        return "from-green-500 to-emerald-600";
      case "B":
        return "from-blue-500 to-cyan-600";
      case "C":
        return "from-yellow-500 to-orange-600";
      case "D":
        return "from-red-500 to-pink-600";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  const getGradeText = (grade: string) => {
    switch (grade) {
      case "A":
        return "Excellent - ATS Friendly";
      case "B":
        return "Good - Minor improvements needed";
      case "C":
        return "Fair - Several improvements recommended";
      case "D":
        return "Needs Work - Major improvements needed";
      default:
        return "Unknown";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[95vh] overflow-hidden flex flex-col"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="sticky top-0 bg-gradient-to-r from-blue-600 to-cyan-600 p-6 flex items-center justify-between"
        >
          <div className="flex items-center gap-3 text-white">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Sparkles className="w-6 h-6" />
            </motion.div>
            <h2 className="text-2xl font-bold">Resume Preview</h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </motion.button>
        </motion.div>

        {/* Tabs */}
        <div className="flex border-b bg-gray-50">
          <motion.button
            onClick={() => setActiveTab("preview")}
            className={`flex-1 py-4 px-6 font-semibold transition-all relative ${
              activeTab === "preview"
                ? "text-blue-600 border-b-2 border-blue-600 bg-white"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Resume Preview
            {activeTab === "preview" && (
              <motion.div
                layoutId="underline"
                className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600"
              />
            )}
          </motion.button>
          <motion.button
            onClick={() => setActiveTab("ats")}
            className={`flex-1 py-4 px-6 font-semibold transition-all relative ${
              activeTab === "ats"
                ? "text-blue-600 border-b-2 border-blue-600 bg-white"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            ATS Score & Tips
            {activeTab === "ats" && (
              <motion.div
                layoutId="underline"
                className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600"
              />
            )}
          </motion.button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            {activeTab === "preview" ? (
              <motion.div
                key="preview"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="p-8 md:p-12"
              >
                {/* Resume Header */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-center border-b-2 border-gray-300 pb-8 mb-8"
                >
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">
                    {data.name}
                  </h1>
                  <div className="flex justify-center gap-6 text-gray-600 flex-wrap">
                    <a href={`mailto:${data.email}`} className="hover:text-blue-600">
                      {data.email}
                    </a>
                    <span>•</span>
                    <a href={`tel:${data.phone}`} className="hover:text-blue-600">
                      {data.phone}
                    </a>
                  </div>
                </motion.div>

                {/* Professional Summary */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mb-8"
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                    Professional Summary
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    Highly motivated {data.experience === "fresher" ? "graduate" : "professional"} with strong technical foundation in software development and problem-solving.
                    {data.experience === "experienced" &&
                      ` ${data.yearsOfExperience}+ years of hands-on experience delivering quality solutions.`}{" "}
                    Passionate about learning new technologies and contributing to innovative projects. Proven ability to collaborate effectively in team environments.
                  </p>
                </motion.div>

                {/* Technical Skills */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mb-8"
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                    Technical Skills
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {data.skills.map((skill, index) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + index * 0.05 }}
                        className="px-4 py-2 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 rounded-lg font-semibold text-sm border border-blue-300"
                      >
                        {skill}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Experience Section */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mb-8"
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                    Experience
                  </h2>
                  {data.experience === "experienced" ? (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-bold text-gray-900">
                          Senior Software Developer
                        </h3>
                        <p className="text-gray-600 text-sm">
                          {data.yearsOfExperience} years of professional experience
                        </p>
                        <ul className="mt-2 ml-4 text-gray-700 space-y-1">
                          <li>
                            • Developed and maintained multiple production applications using
                            modern technologies
                          </li>
                          <li>
                            • Collaborated with cross-functional teams to deliver high-quality
                            solutions
                          </li>
                          <li>
                            • Implemented best practices in code quality and system design
                          </li>
                          <li>
                            • Mentored junior team members and conducted code reviews
                          </li>
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-bold text-gray-900">
                          Internship / Academic Projects
                        </h3>
                        <p className="text-gray-600 text-sm">
                          Hands-on experience with real-world projects
                        </p>
                        <ul className="mt-2 ml-4 text-gray-700 space-y-1">
                          <li>
                            • Completed multiple academic projects demonstrating strong
                            technical skills
                          </li>
                          <li>
                            • Gained practical experience in software development lifecycle
                          </li>
                          <li>
                            • Worked on collaborative projects with team members
                          </li>
                          <li>
                            • Actively learning new technologies and best practices
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}
                </motion.div>

                {/* Education */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mb-8"
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                    Education
                  </h2>
                  <div>
                    <h3 className="font-bold text-gray-900">
                      Bachelor of Technology in Computer Science / Information Technology
                    </h3>
                    <p className="text-gray-600">University / Institute Name</p>
                  </div>
                </motion.div>

                {/* Certifications */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="mb-8"
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                    Certifications & Achievements
                  </h2>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Completed by Shiksha NextGen training programs</li>
                    <li>• Proficient in multiple programming languages and frameworks</li>
                    <li>• Strong problem-solving and analytical skills</li>
                  </ul>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="ats"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="p-8 md:p-12"
              >
                {/* ATS Score Card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                  className={`bg-gradient-to-br ${getGradeColor(
                    atsScore.grade
                  )} rounded-2xl p-8 text-white mb-8 shadow-lg`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/80 text-lg mb-2">ATS Compatibility Score</p>
                      <h2 className="text-5xl font-bold mb-2">{atsScore.score}/100</h2>
                      <p className="text-lg font-semibold">{getGradeText(atsScore.grade)}</p>
                    </div>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="text-white/20"
                    >
                      <div className="text-9xl font-bold">{atsScore.grade}</div>
                    </motion.div>
                  </div>

                  {/* Score Bar */}
                  <div className="mt-6 bg-white/20 rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${atsScore.score}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-white rounded-full"
                    />
                  </div>
                </motion.div>

                {/* Issues & Fixes */}
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Issues */}
                  {atsScore.issues.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <AlertCircle className="w-6 h-6 text-red-600" />
                        Issues Found
                      </h3>
                      <div className="space-y-3">
                        {atsScore.issues.map((issue, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 + index * 0.1 }}
                            className="bg-red-50 border-l-4 border-red-500 p-4 rounded"
                          >
                            <p className="text-red-700 text-sm">{issue}</p>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Suggestions */}
                  {atsScore.suggestions.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <CheckCircle className="w-6 h-6 text-green-600" />
                        Improvement Tips
                      </h3>
                      <div className="space-y-3">
                        {atsScore.suggestions.map((suggestion, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + index * 0.1 }}
                            className="bg-green-50 border-l-4 border-green-500 p-4 rounded"
                          >
                            <p className="text-green-700 text-sm">{suggestion}</p>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* ATS Tips */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mt-8 bg-blue-50 border border-blue-300 rounded-lg p-6"
                >
                  <h3 className="text-lg font-bold text-blue-900 mb-4">
                    ATS Optimization Tips
                  </h3>
                  <ul className="space-y-2 text-blue-800 text-sm">
                    <li>
                      • Use standard section headings (Summary, Experience, Education, Skills)
                    </li>
                    <li>
                      • Include keywords from the job description throughout your resume
                    </li>
                    <li>
                      • Use action verbs (developed, implemented, managed, designed, created)
                    </li>
                    <li>
                      • Avoid tables, graphics, and unusual formatting
                    </li>
                    <li>
                      • Use standard fonts and keep formatting simple
                    </li>
                    <li>
                      • Include relevant certifications and technical skills
                    </li>
                    <li>
                      • Save as PDF to preserve formatting when submitting
                    </li>
                  </ul>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer - Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="sticky bottom-0 border-t bg-gray-50 p-6 flex gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleDownload}
            disabled={downloading}
            className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:shadow-lg text-white font-semibold py-3 px-6 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            {downloading ? "Generating PDF..." : "Download Resume (PDF)"}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 border-2 border-blue-600 text-blue-600 font-semibold py-3 px-6 rounded-xl hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
          >
            <Share2 className="w-4 h-4" />
            Share
          </motion.button>
          <Button variant="outline" onClick={onClose} className="flex-1">
            Close
          </Button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
