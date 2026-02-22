import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Upload, FileText, Sparkles, ArrowLeft, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

// Mock jobs database to get job details
const jobsDatabase = [
  {
    id: 1,
    title: "Java Full Stack Developer",
    company: "TechCorp Solutions",
    location: "Bangalore",
  },
  {
    id: 2,
    title: "Python Data Engineer",
    company: "DataFlow Analytics",
    location: "Hyderabad",
  },
  {
    id: 3,
    title: "Frontend Developer",
    company: "PixelCraft",
    location: "Pune",
  },
  {
    id: 4,
    title: "Backend Node.js Developer",
    company: "CloudBridge",
    location: "Chennai",
  },
  {
    id: 5,
    title: "DevOps Engineer",
    company: "InfraTech",
    location: "Noida",
  },
];

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  experience: "fresher" | "experienced";
  yearsOfExperience: string;
  skills: string[];
  resume: File | null;
  coverLetter: string;
}

interface ResumeData {
  name: string;
  email: string;
  phone: string;
  skills: string[];
  yearsOfExperience: string;
  experience: "fresher" | "experienced";
}

const AVAILABLE_SKILLS = [
  "Java",
  "Python",
  "JavaScript",
  "React",
  "Node.js",
  "SQL",
  "MongoDB",
  "Docker",
  "AWS",
  "Git",
  "Spring Boot",
  "Express",
  "TypeScript",
  "GraphQL",
  "REST APIs",
  "Kubernetes",
  "CI/CD",
  "Microservices",
];

export default function JobApplicationPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();

  const job = jobsDatabase.find(j => j.id === parseInt(jobId || "0"));

  const [formData, setFormData] = useState<FormData>({
    fullName: user?.fullName || "",
    email: user?.email || "",
    phone: user?.mobile || "",
    experience: "fresher",
    yearsOfExperience: "",
    skills: [],
    resume: null,
    coverLetter: "",
  });

  const [skillInput, setSkillInput] = useState("");
  const [showResumeGenerator, setShowResumeGenerator] = useState(false);
  const [resumePreview, setResumePreview] = useState<ResumeData | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  if (!job) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto py-20 text-center">
          <h1 className="text-4xl font-bold mb-4">Job Not Found</h1>
          <p className="text-gray-600 mb-6">The job application page you're looking for doesn't exist.</p>
          <Button onClick={() => navigate("/jobs")} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Jobs
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  // Validate form
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email format";

    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ""))) newErrors.phone = "Phone number must be 10 digits";

    if (formData.experience === "experienced" && !formData.yearsOfExperience) {
      newErrors.yearsOfExperience = "Years of experience is required";
    }

    if (formData.skills.length === 0) newErrors.skills = "Please select at least one skill";

    if (!formData.resume) newErrors.resume = "Resume upload is required";
    else if (formData.resume.type !== "application/pdf") {
      newErrors.resume = "Only PDF files are allowed";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle skill addition
  const handleAddSkill = (skill: string) => {
    if (!formData.skills.includes(skill)) {
      setFormData({
        ...formData,
        skills: [...formData.skills, skill],
      });
      setSkillInput("");
    }
  };

  // Handle custom skill
  const handleAddCustomSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, skillInput.trim()],
      });
      setSkillInput("");
    }
  };

  // Remove skill
  const handleRemoveSkill = (skillToRemove: string) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(s => s !== skillToRemove),
    });
  };

  // Generate resume
  const handleGenerateResume = () => {
    const resumeData: ResumeData = {
      name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      skills: formData.skills,
      yearsOfExperience: formData.yearsOfExperience,
      experience: formData.experience,
    };
    setResumePreview(resumeData);
    setShowPreview(true);
  };

  // Download resume as PDF
  const handleDownloadResume = () => {
    if (!resumePreview) return;

    // Simple PDF generation (in production, use a library like pdfkit or jsPDF)
    const resumeContent = `
RESUME

${resumePreview.name}
${resumePreview.email} | ${resumePreview.phone}

PROFESSIONAL SUMMARY
Skilled ${resumePreview.experience === 'fresher' ? 'graduate' : 'professional'} with expertise in various technologies.
${resumePreview.experience === 'experienced' ? `${resumePreview.yearsOfExperience} years of professional experience.` : ''}

TECHNICAL SKILLS
${resumePreview.skills.join(', ')}

EXPERIENCE
${resumePreview.experience === 'experienced' ? `${resumePreview.yearsOfExperience} years in software development and related roles.` : 'Recent graduate with academic projects.'}

EDUCATION
Bachelor's Degree in Computer Science / Information Technology
    `;

    // Create a blob and download
    const element = document.createElement("a");
    const file = new Blob([resumeContent], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${resumePreview.name}-resume.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    toast({
      title: "Resume Downloaded",
      description: "Your resume has been downloaded successfully",
    });
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields correctly",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // In production, save to Supabase
      const applicationData = {
        jobId: job.id,
        userId: user?.id,
        ...formData,
        appliedAt: new Date().toISOString(),
        status: "applied",
      };

      // Save to localStorage (mock storage)
      const existingApplications = JSON.parse(localStorage.getItem("jobApplications") || "[]");
      existingApplications.push(applicationData);
      localStorage.setItem("jobApplications", JSON.stringify(existingApplications));

      toast({
        title: "Application Submitted",
        description: `You have successfully applied for ${job.title} at ${job.company}`,
      });

      // Redirect to dashboard
      navigate("/student-dashboard");
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Failed to submit application. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Back Button */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-6 py-4">
          <button
            onClick={() => navigate(`/jobs/${jobId}`)}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Job Details
          </button>
        </div>
      </div>

      <main className="container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          {/* Header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-8 mb-8"
          >
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Job Application</h1>
            <p className="text-lg text-gray-600">
              Apply for <span className="font-semibold text-blue-600">{job.title}</span> at{" "}
              <span className="font-semibold">{job.company}</span>
            </p>
          </motion.div>

          {/* Application Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Personal Information</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Full Name *
                  </label>
                  <Input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => {
                      setFormData({ ...formData, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: "" });
                    }}
                    placeholder="Enter your full name"
                    className={`h-12 border-2 transition-colors ${
                      errors.fullName ? "border-red-500" : "border-gray-200"
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Email Address *
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: "" });
                    }}
                    placeholder="Enter your email"
                    className={`h-12 border-2 transition-colors ${
                      errors.email ? "border-red-500" : "border-gray-200"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Phone Number *
                  </label>
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData({
                        ...formData,
                        phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                      });
                      if (errors.phone) setErrors({ ...errors, phone: "" });
                    }}
                    placeholder="Enter your phone number"
                    className={`h-12 border-2 transition-colors ${
                      errors.phone ? "border-red-500" : "border-gray-200"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                  )}
                </div>

                {/* Experience Type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Experience Level *
                  </label>
                  <select
                    value={formData.experience}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        experience: e.target.value as "fresher" | "experienced",
                      })
                    }
                    className="w-full h-12 px-4 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                  >
                    <option value="fresher">Fresher</option>
                    <option value="experienced">Experienced</option>
                  </select>
                </div>
              </div>

              {/* Years of Experience (conditional) */}
              {formData.experience === "experienced" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6"
                >
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Years of Experience *
                  </label>
                  <Input
                    type="number"
                    value={formData.yearsOfExperience}
                    onChange={(e) => {
                      setFormData({
                        ...formData,
                        yearsOfExperience: e.target.value,
                      });
                      if (errors.yearsOfExperience)
                        setErrors({ ...errors, yearsOfExperience: "" });
                    }}
                    placeholder="Enter years of experience"
                    min="0"
                    max="70"
                    className={`h-12 border-2 transition-colors ${
                      errors.yearsOfExperience ? "border-red-500" : "border-gray-200"
                    }`}
                  />
                  {errors.yearsOfExperience && (
                    <p className="text-red-500 text-xs mt-1">{errors.yearsOfExperience}</p>
                  )}
                </motion.div>
              )}
            </motion.div>

            {/* Skills Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Technical Skills</h2>

              {/* Skill Input */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Select or Add Skills *
                </label>
                <div className="flex gap-2">
                  <Input
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    placeholder="Type a skill or select from suggestions"
                    className="h-12 border-2 border-gray-200"
                    list="skills-list"
                  />
                  <Button
                    type="button"
                    onClick={handleAddCustomSkill}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Add
                  </Button>
                </div>
                <datalist id="skills-list">
                  {AVAILABLE_SKILLS.filter(s => !formData.skills.includes(s)).map(skill => (
                    <option key={skill} value={skill} />
                  ))}
                </datalist>
              </div>

              {/* Suggested Skills */}
              <div className="mb-6">
                <p className="text-sm text-gray-600 mb-3">Suggested Skills:</p>
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_SKILLS.filter(s => !formData.skills.includes(s)).map(skill => (
                    <motion.button
                      key={skill}
                      type="button"
                      onClick={() => handleAddSkill(skill)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-blue-100 hover:text-blue-700 transition-colors text-sm font-medium"
                    >
                      + {skill}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Selected Skills */}
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-3">Selected Skills ({formData.skills.length}):</p>
                <div className="flex flex-wrap gap-2">
                  {formData.skills.map(skill => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-medium flex items-center gap-2"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        className="hover:bg-blue-200 rounded-full p-1"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                </div>
                {errors.skills && (
                  <p className="text-red-500 text-xs mt-2">{errors.skills}</p>
                )}
              </div>
            </motion.div>

            {/* Resume Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Resume Upload</h2>

              {/* Resume Upload */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Upload Resume (PDF only) *
                </label>
                <motion.label
                  whileHover={{ borderColor: "#2563eb" }}
                  className={`block border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                    errors.resume ? "border-red-500 bg-red-50" : "border-gray-300 bg-gray-50 hover:bg-blue-50"
                  }`}
                >
                  <Upload className={`w-8 h-8 mx-auto mb-3 ${errors.resume ? "text-red-500" : "text-gray-400"}`} />
                  <p className="text-sm font-semibold text-gray-900">
                    {formData.resume ? formData.resume.name : "Click to upload or drag and drop"}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">PDF files only</p>
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setFormData({ ...formData, resume: file });
                        if (errors.resume) setErrors({ ...errors, resume: "" });
                      }
                    }}
                    className="hidden"
                  />
                </motion.label>
                {errors.resume && (
                  <p className="text-red-500 text-xs mt-2">{errors.resume}</p>
                )}
              </div>

              {/* Resume Generator */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="border-t pt-6"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-600" />
                  Generate Smart Resume by Shiksha NextGen
                </h3>
                <p className="text-gray-600 mb-4">
                  Create a professional resume from the information you've entered above.
                </p>
                <Button
                  type="button"
                  onClick={handleGenerateResume}
                  className="bg-gradient-to-r from-blue-600 to-blue-800 hover:shadow-lg"
                >
                  Generate Resume
                </Button>
              </motion.div>
            </motion.div>

            {/* Cover Letter Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Cover Letter</h2>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Cover Letter (Optional)
              </label>
              <textarea
                value={formData.coverLetter}
                onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                placeholder="Write a brief cover letter explaining why you're interested in this role..."
                rows={5}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors resize-none"
              />
            </motion.div>

            {/* Submit Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex gap-4"
            >
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate(`/jobs/${jobId}`)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={submitting}
                className="flex-1 bg-gradient-to-r from-green-600 to-green-800 hover:shadow-lg"
              >
                {submitting ? "Submitting..." : "Submit Application"}
              </Button>
            </motion.div>
          </form>
        </motion.div>
      </main>

      {/* Resume Preview Modal */}
      <AnimatePresence>
        {showPreview && resumePreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowPreview(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={e => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <FileText className="w-6 h-6 text-blue-600" />
                  Resume Preview
                </h2>
                <button
                  onClick={() => setShowPreview(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Resume Content */}
              <div className="p-8 space-y-6">
                {/* Header */}
                <div className="text-center border-b pb-6">
                  <h1 className="text-3xl font-bold text-gray-900">{resumePreview.name}</h1>
                  <p className="text-gray-600 mt-2">
                    {resumePreview.email} | {resumePreview.phone}
                  </p>
                </div>

                {/* Professional Summary */}
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3">Professional Summary</h2>
                  <p className="text-gray-700">
                    Skilled {resumePreview.experience === "fresher" ? "graduate" : "professional"} with expertise in various technologies.
                    {resumePreview.experience === "experienced" && ` ${resumePreview.yearsOfExperience} years of professional experience.`}
                  </p>
                </div>

                {/* Skills */}
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3">Technical Skills</h2>
                  <div className="flex flex-wrap gap-2">
                    {resumePreview.skills.map(skill => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Experience */}
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3">Experience</h2>
                  <p className="text-gray-700">
                    {resumePreview.experience === "experienced"
                      ? `${resumePreview.yearsOfExperience} years in software development and related roles.`
                      : "Recent graduate with academic projects and internship experience."}
                  </p>
                </div>

                {/* Education */}
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3">Education</h2>
                  <p className="text-gray-700">Bachelor's Degree in Computer Science / Information Technology</p>
                </div>

                {/* Action Buttons */}
                <div className="border-t pt-6 flex gap-4">
                  <Button
                    onClick={handleDownloadResume}
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Download Resume
                  </Button>
                  <Button
                    onClick={() => setShowPreview(false)}
                    variant="outline"
                    className="flex-1"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
