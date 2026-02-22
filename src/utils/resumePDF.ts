import html2pdf from 'html2pdf.js';

interface ResumeData {
  name: string;
  email: string;
  phone: string;
  skills: string[];
  yearsOfExperience: string;
  experience: "fresher" | "experienced";
}

export const generateResumePDF = async (data: ResumeData) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #333;
          background: white;
        }
        
        .container {
          width: 100%;
          max-width: 210mm;
          height: 297mm;
          padding: 20mm;
          background: white;
          margin: 0 auto;
        }
        
        /* Header Section */
        .header {
          text-align: center;
          border-bottom: 3px solid #2563eb;
          padding-bottom: 15px;
          margin-bottom: 20px;
        }
        
        .name {
          font-size: 28px;
          font-weight: 700;
          color: #1e40af;
          margin-bottom: 8px;
          letter-spacing: 0.5px;
        }
        
        .contact-info {
          display: flex;
          justify-content: center;
          gap: 20px;
          font-size: 11px;
          color: #555;
          flex-wrap: wrap;
        }
        
        .contact-info a {
          text-decoration: none;
          color: #2563eb;
        }
        
        /* Section Styling */
        .section {
          margin-bottom: 16px;
        }
        
        .section-title {
          font-size: 14px;
          font-weight: 700;
          color: white;
          background: linear-gradient(to right, #2563eb, #0891b2);
          padding: 8px 12px;
          margin-bottom: 10px;
          border-radius: 4px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        /* Professional Summary */
        .summary-text {
          font-size: 11px;
          line-height: 1.5;
          color: #333;
          text-align: justify;
        }
        
        /* Skills Section */
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
          margin-top: 8px;
        }
        
        .skill-tag {
          background: linear-gradient(135deg, #dbeafe 0%, #cffafe 100%);
          color: #0369a1;
          padding: 6px 10px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 600;
          border: 1px solid #0ea5e9;
          text-align: center;
        }
        
        /* Experience Section */
        .experience-item {
          margin-bottom: 12px;
        }
        
        .job-title {
          font-size: 12px;
          font-weight: 700;
          color: #1e40af;
          margin-bottom: 2px;
        }
        
        .job-duration {
          font-size: 10px;
          color: #666;
          margin-bottom: 6px;
          font-style: italic;
        }
        
        .job-description {
          font-size: 10px;
          line-height: 1.4;
          color: #333;
          margin-left: 10px;
        }
        
        .job-description li {
          margin-bottom: 3px;
          list-style-position: inside;
        }
        
        /* Education Section */
        .education-item {
          font-size: 11px;
          margin-bottom: 8px;
        }
        
        .degree {
          font-weight: 700;
          color: #1e40af;
          margin-bottom: 2px;
        }
        
        .institution {
          color: #666;
          font-size: 10px;
        }
        
        /* Certifications */
        .cert-item {
          font-size: 10px;
          margin-bottom: 4px;
          margin-left: 10px;
          color: #333;
        }
        
        /* Footer */
        .footer {
          border-top: 2px solid #e5e7eb;
          padding-top: 10px;
          margin-top: 15px;
          text-align: center;
          font-size: 9px;
          color: #999;
        }
        
        /* Page Break */
        @media print {
          .container {
            page-break-after: always;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <!-- Header -->
        <div class="header">
          <div class="name">${escapeHtml(data.name)}</div>
          <div class="contact-info">
            <a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a>
            <span>•</span>
            <a href="tel:${escapeHtml(data.phone)}">${escapeHtml(data.phone)}</a>
          </div>
        </div>
        
        <!-- Professional Summary -->
        <div class="section">
          <div class="section-title">Professional Summary</div>
          <div class="summary-text">
            Highly motivated ${data.experience === 'fresher' ? 'graduate' : 'professional'} with strong technical foundation in software development and problem-solving.
            ${data.experience === 'experienced' ? `${escapeHtml(data.yearsOfExperience)}+ years of hands-on experience delivering quality solutions.` : ''}
            Passionate about learning new technologies and contributing to innovative projects. Proven ability to collaborate effectively in team environments.
          </div>
        </div>
        
        <!-- Technical Skills -->
        <div class="section">
          <div class="section-title">Technical Skills</div>
          <div class="skills-grid">
            ${data.skills.map(skill => `<div class="skill-tag">${escapeHtml(skill)}</div>`).join('')}
          </div>
        </div>
        
        <!-- Experience -->
        <div class="section">
          <div class="section-title">${data.experience === 'experienced' ? 'Experience' : 'Internship & Academic Projects'}</div>
          ${data.experience === 'experienced' ? `
            <div class="experience-item">
              <div class="job-title">Senior Software Developer</div>
              <div class="job-duration">${escapeHtml(data.yearsOfExperience)}+ years of professional experience</div>
              <div class="job-description">
                <ul>
                  <li>Developed and maintained multiple production applications using modern technologies</li>
                  <li>Collaborated with cross-functional teams to deliver high-quality solutions</li>
                  <li>Implemented best practices in code quality and system design</li>
                  <li>Mentored junior team members and conducted code reviews</li>
                </ul>
              </div>
            </div>
          ` : `
            <div class="experience-item">
              <div class="job-title">Internship / Academic Projects</div>
              <div class="job-duration">Hands-on experience with real-world projects</div>
              <div class="job-description">
                <ul>
                  <li>Completed multiple academic projects demonstrating strong technical skills</li>
                  <li>Gained practical experience in software development lifecycle</li>
                  <li>Worked on collaborative projects with team members</li>
                  <li>Actively learning new technologies and best practices</li>
                </ul>
              </div>
            </div>
          `}
        </div>
        
        <!-- Education -->
        <div class="section">
          <div class="section-title">Education</div>
          <div class="education-item">
            <div class="degree">Bachelor of Technology in Computer Science / Information Technology</div>
            <div class="institution">University / Institute Name</div>
          </div>
        </div>
        
        <!-- Certifications -->
        <div class="section">
          <div class="section-title">Certifications & Achievements</div>
          <div class="cert-item">• Completed Shiksha NextGen training programs</div>
          <div class="cert-item">• Proficient in multiple programming languages and frameworks</div>
          <div class="cert-item">• Strong problem-solving and analytical skills</div>
        </div>
        
        <!-- Footer -->
        <div class="footer">
          Generated by Shiksha NextGen - Professional Resume Builder | ${new Date().toLocaleDateString()}
        </div>
      </div>
    </body>
    </html>
  `;

  const options = {
    margin: 0,
    filename: `${data.name.replace(/\s+/g, '-')}-Resume.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
  };

  try {
    html2pdf().set(options).from(html).save();
    return { success: true, message: 'Resume downloaded successfully!' };
  } catch (error) {
    console.error('Error generating PDF:', error);
    return { success: false, message: 'Failed to generate PDF' };
  }
};

// Helper function to escape HTML special characters
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}
