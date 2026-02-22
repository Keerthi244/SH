import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { MapPin, Briefcase, Clock, Zap, ArrowLeft, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

// Mock job data - In production, this will come from Supabase
const jobsDatabase = [
  {
    id: 1,
    title: "Java Full Stack Developer",
    company: "TechCorp Solutions",
    location: "Bangalore",
    type: "Full-time",
    exp: "2 - 5 years",
    salary: "₹8.0 LPA - ₹15.0 LPA",
    skills: ["Java", "Spring Boot", "React", "MySQL"],
    category: "IT",
    description: "We are looking for an experienced Java Full Stack Developer to join our dynamic team. You will be responsible for developing and maintaining robust backend and frontend solutions.",
    fullDescription: `
      Join TechCorp Solutions as a Java Full Stack Developer and work on cutting-edge technologies in a collaborative environment. 
      This is an excellent opportunity to grow your technical skills and contribute to meaningful projects that impact millions of users.
      
      We value innovation, teamwork, and continuous learning. If you're passionate about building scalable applications and want to take your career to the next level, we'd love to hear from you!
    `,
    responsibilities: [
      "Develop and maintain Java-based backend services using Spring Boot",
      "Build responsive frontend applications with React and modern JavaScript",
      "Design and optimize database schemas with MySQL",
      "Collaborate with cross-functional teams to deliver high-quality solutions",
      "Write clean, maintainable code and follow best practices",
      "Participate in code reviews and contribute to team knowledge sharing",
      "Troubleshoot and debug production issues"
    ],
    requiredSkills: ["Java 8+", "Spring Boot", "React", "MySQL", "RESTful APIs", "Git", "Agile Methodologies"],
    preferredSkills: ["Microservices", "Docker", "AWS", "CI/CD"],
    benefits: ["Health Insurance", "Flexible working hours", "Professional development", "Stock options"],
    aboutCompany: "TechCorp Solutions is a leading software development company specializing in enterprise solutions. We have a team of 200+ talented developers working on projects for global clients."
  },
  {
    id: 2,
    title: "Python Data Engineer",
    company: "DataFlow Analytics",
    location: "Hyderabad",
    type: "Full-time",
    exp: "3 - 7 years",
    salary: "₹10.0 LPA - ₹20.0 LPA",
    skills: ["Python", "ETL", "AWS", "SQL"],
    category: "IT",
    description: "Looking for a skilled Data Engineer to design and implement ETL pipelines for our analytics platform.",
    fullDescription: `
      Join DataFlow Analytics and work on large-scale data engineering projects. You'll be responsible for designing, building, and maintaining ETL pipelines that process petabytes of data daily.
      
      This role offers the opportunity to work with cutting-edge big data technologies and contribute to data-driven decision making at scale.
    `,
    responsibilities: [
      "Design and implement ETL pipelines using Python",
      "Optimize database queries and improve data processing performance",
      "Work with AWS services for data storage and processing",
      "Collaborate with data scientists and analysts",
      "Monitor and maintain data pipelines",
      "Document code and create technical specifications"
    ],
    requiredSkills: ["Python", "SQL", "ETL concepts", "AWS", "Data modeling"],
    preferredSkills: ["Spark", "Kafka", "Docker", "Machine Learning basics"],
    benefits: ["Competitive salary", "Health benefits", "Learning budget", "Remote work options"],
    aboutCompany: "DataFlow Analytics is a data analytics company providing insights to Fortune 500 companies."
  },
  {
    id: 3,
    title: "Frontend Developer",
    company: "PixelCraft",
    location: "Pune",
    type: "Full-time",
    exp: "1 - 3 years",
    salary: "₹6.0 LPA - ₹12.0 LPA",
    skills: ["React", "Tailwind", "JavaScript"],
    category: "IT",
    description: "Join our creative team and build beautiful, user-friendly web applications.",
    fullDescription: `
      PixelCraft is looking for a talented Frontend Developer to join our design-driven development team. You'll work closely with designers and backend developers to create stunning user experiences.
    `,
    responsibilities: [
      "Develop responsive web applications using React",
      "Implement UI designs using Tailwind CSS",
      "Optimize application performance",
      "Write unit tests and maintain code quality",
      "Collaborate with designers and product managers"
    ],
    requiredSkills: ["React", "JavaScript/TypeScript", "CSS", "HTML"],
    preferredSkills: ["Next.js", "Tailwind CSS", "Testing libraries"],
    benefits: ["Health insurance", "Learning opportunities", "Flexible hours"],
    aboutCompany: "PixelCraft is a web development agency known for creating beautiful digital experiences."
  },
  {
    id: 4,
    title: "Backend Node.js Developer",
    company: "CloudBridge",
    location: "Chennai",
    type: "Full-time",
    exp: "2 - 4 years",
    salary: "₹7.0 LPA - ₹14.0 LPA",
    skills: ["Node.js", "MongoDB", "Express"],
    category: "IT",
    description: "Build scalable backend services with Node.js and modern web technologies.",
    fullDescription: `
      CloudBridge is seeking a Backend Node.js Developer to help us build scalable, reliable backend services that power our platform.
    `,
    responsibilities: [
      "Develop backend APIs using Node.js and Express",
      "Design database schemas with MongoDB",
      "Implement authentication and authorization",
      "Build and maintain microservices",
      "Write comprehensive tests"
    ],
    requiredSkills: ["Node.js", "Express", "MongoDB", "RESTful APIs"],
    preferredSkills: ["GraphQL", "Docker", "Kubernetes", "AWS"],
    benefits: ["Competitive salary", "Health benefits", "Work-life balance"],
    aboutCompany: "CloudBridge is a cloud infrastructure company helping businesses scale."
  },
  {
    id: 5,
    title: "DevOps Engineer",
    company: "InfraTech",
    location: "Noida",
    type: "Full-time",
    exp: "4 - 8 years",
    salary: "₹12.0 LPA - ₹25.0 LPA",
    skills: ["Docker", "Kubernetes", "AWS"],
    category: "IT",
    description: "Lead our infrastructure initiatives and manage cloud deployments at scale.",
    fullDescription: `
      InfraTech is looking for an experienced DevOps Engineer to lead our infrastructure transformation. You'll work with state-of-the-art technologies and manage deployments across multiple regions.
    `,
    responsibilities: [
      "Design and implement CI/CD pipelines",
      "Manage Kubernetes clusters",
      "Implement infrastructure as code",
      "Monitor system performance and troubleshoot issues",
      "Mentor junior team members"
    ],
    requiredSkills: ["Docker", "Kubernetes", "AWS", "Linux", "CI/CD"],
    preferredSkills: ["Terraform", "Jenkins", "Prometheus", "ELK Stack"],
    benefits: ["Highest salary in the package", "Stock options", "Learning budget"],
    aboutCompany: "InfraTech is a leading DevOps consulting firm."
  },
  // HR Jobs
  {
    id: 6,
    title: "HR Recruiter",
    company: "PeopleFirst HR",
    location: "Chennai",
    type: "Full-time",
    exp: "1 - 3 years",
    salary: "₹3.5 LPA - ₹6.0 LPA",
    skills: ["Hiring", "Screening", "Onboarding"],
    category: "HR",
    description: "Help us build great teams by recruiting talented professionals.",
    fullDescription: `
      PeopleFirst HR is looking for an enthusiastic HR Recruiter to join our team. You'll be responsible for sourcing, screening, and hiring top talent for various positions.
    `,
    responsibilities: [
      "Source candidates through various channels",
      "Screen resumes and conduct initial interviews",
      "Coordinate with hiring managers",
      "Manage recruitment pipeline",
      "Conduct new employee onboarding"
    ],
    requiredSkills: ["Recruiting", "Communication", "LinkedIn", "HRIS systems"],
    preferredSkills: ["Technical recruiting", "Data analytics"],
    benefits: ["Health insurance", "Incentive programs"],
    aboutCompany: "PeopleFirst HR is a recruitment and HR services company."
  },
  {
    id: 7,
    title: "HR Generalist",
    company: "WorkCulture Pvt Ltd",
    location: "Bangalore",
    type: "Full-time",
    exp: "2 - 5 years",
    salary: "₹4.5 LPA - ₹8.0 LPA",
    skills: ["Payroll", "Policies", "Compliance"],
    category: "HR",
    description: "Support our organization with comprehensive HR services and employee relations.",
    fullDescription: `
      WorkCulture Pvt Ltd is looking for an HR Generalist to handle various HR functions and support our growing organization.
    `,
    responsibilities: [
      "Manage payroll and benefits",
      "Develop and implement HR policies",
      "Handle employee relations issues",
      "Conduct training and development programs",
      "Ensure compliance with labor laws"
    ],
    requiredSkills: ["HR policies", "Payroll management", "Employee relations"],
    preferredSkills: ["HRIS", "Analytics", "Labor law knowledge"],
    benefits: ["Health insurance", "Flexible hours", "Professional development"],
    aboutCompany: "WorkCulture Pvt Ltd focuses on building positive workplace cultures."
  },
];

export default function JobDetailPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const job = jobsDatabase.find(j => j.id === parseInt(jobId || '0'));

  if (!job) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto py-20 text-center">
          <h1 className="text-4xl font-bold mb-4">Job Not Found</h1>
          <p className="text-gray-600 mb-6">The job you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => navigate('/jobs')} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Jobs
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const handleApplyClick = () => {
    if (!user) {
      // Redirect to student auth page
      navigate(`/student-auth?redirectTo=/job-application/${job.id}`);
    } else {
      // Redirect to job application form
      navigate(`/job-application/${job.id}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Back Button */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-6 py-4">
          <button
            onClick={() => navigate('/jobs')}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Jobs
          </button>
        </div>
      </div>

      <main className="container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Job Header */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h1 className="text-4xl font-bold text-gray-900 mb-3">{job.title}</h1>
                  <p className="text-2xl text-blue-600 font-semibold mb-6">{job.company}</p>
                  
                  {/* Job Meta Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-blue-600" />
                      <span className="text-gray-700">{job.location}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Briefcase className="w-5 h-5 text-blue-600" />
                      <span className="text-gray-700">{job.type}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-blue-600" />
                      <span className="text-gray-700">{job.exp}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Zap className="w-5 h-5 text-green-600" />
                      <span className="text-green-600 font-bold">{job.salary}</span>
                    </div>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                >
                  <Share2 className="w-5 h-5 text-gray-600" />
                </motion.button>
              </div>
            </motion.div>

            {/* About the Role */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About the Role</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{job.description}</p>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{job.fullDescription}</p>
            </motion.div>

            {/* Responsibilities */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Responsibilities</h2>
              <ul className="space-y-3">
                {job.responsibilities.map((responsibility, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.05 }}
                    className="flex items-start gap-4"
                  >
                    <span className="mt-2 w-2 h-2 bg-blue-600 rounded-full flex-shrink-0"></span>
                    <span className="text-gray-700">{responsibility}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Skills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Required Skills</h2>
              <div className="flex flex-wrap gap-3 mb-8">
                {job.requiredSkills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors cursor-pointer"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>

              {job.preferredSkills && job.preferredSkills.length > 0 && (
                <>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Preferred Skills</h3>
                  <div className="flex flex-wrap gap-3">
                    {job.preferredSkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </motion.div>

            {/* Benefits */}
            {job.benefits && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="bg-white rounded-2xl shadow-lg p-8"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Benefits & Perks</h2>
                <ul className="space-y-3">
                  {job.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center gap-3 text-gray-700">
                      <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            {/* About Company */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl shadow-lg p-8 border border-blue-200"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About {job.company}</h2>
              <p className="text-gray-700 leading-relaxed">{job.aboutCompany}</p>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="sticky top-20 space-y-4"
            >
              {/* Apply Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleApplyClick}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white font-bold py-4 px-6 rounded-xl hover:shadow-lg transition-all duration-300 text-lg"
              >
                Apply Now
              </motion.button>

              {/* Quick Info Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="font-bold text-gray-900 mb-4">Quick Info</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Experience</p>
                    <p className="font-semibold text-gray-900">{job.exp}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Salary Range</p>
                    <p className="font-semibold text-green-600">{job.salary}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Job Type</p>
                    <p className="font-semibold text-gray-900">{job.type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Location</p>
                    <p className="font-semibold text-gray-900">{job.location}</p>
                  </div>
                </div>
              </div>

              {/* Skills Preview */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="font-bold text-gray-900 mb-4">Top Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Similar Jobs Placeholder */}
              <div className="bg-blue-50 rounded-2xl shadow-lg p-6 border border-blue-200">
                <h3 className="font-bold text-gray-900 mb-2">Similar Opportunities</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Browse {job.category} jobs to find more similar positions.
                </p>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => navigate(`/jobs?category=${job.category}`)}
                >
                  View More {job.category} Jobs
                </Button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
