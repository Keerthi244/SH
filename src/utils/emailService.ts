// Email service for sending automated notifications

export interface EmailTemplate {
  subject: string;
  htmlBody: string;
  plainTextBody: string;
}

// Email configuration types
export interface EmailConfig {
  from: string;
  fromName: string;
  service: 'sendgrid' | 'smtp' | 'api';
}

// Generate shortlist notification email
export const generateShortlistEmail = (
  candidateName: string,
  jobTitle: string,
  companyName: string,
  interviewLink: string = 'dashboard/interview'
): EmailTemplate => {
  const fullLink = `${window.location.origin}/student-login?redirect=${encodeURIComponent(interviewLink)}`;

  return {
    subject: `Congratulations! You are Shortlisted – ${companyName}`,
    htmlBody: `
      <html>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 20px; border-radius: 10px 10px 0 0; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 28px;">🎉 Congratulations!</h1>
            </div>

            <!-- Main Content -->
            <div style="background: #f9f9f9; padding: 40px 20px; border-radius: 0 0 10px 10px;">
              <p style="font-size: 16px; margin-bottom: 15px;">
                Hi <strong>${candidateName}</strong>,
              </p>

              <p style="font-size: 16px; margin-bottom: 20px;">
                We are delighted to inform you that <strong>you have been shortlisted</strong> for the position of <strong>${jobTitle}</strong> at <strong>${companyName}</strong>.
              </p>

              <p style="font-size: 16px; margin-bottom: 20px;">
                Your profile perfectly matches our requirements, and we are impressed with your qualifications and experience. We would like to proceed to the next round of our hiring process.
              </p>

              <!-- Details Box -->
              <div style="background: white; border-left: 4px solid #667eea; padding: 20px; margin: 25px 0; border-radius: 5px;">
                <p style="margin: 0; font-size: 14px;"><strong>Position:</strong> ${jobTitle}</p>
                <p style="margin: 10px 0 0 0; font-size: 14px;"><strong>Company:</strong> ${companyName}</p>
                <p style="margin: 10px 0 0 0; font-size: 14px;"><strong>Status:</strong> <span style="color: #28a745; font-weight: bold;">✓ Shortlisted</span></p>
              </div>

              <!-- CTA Button -->
              <div style="text-align: center; margin: 30px 0;">
                <a href="${fullLink}" style="display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 14px 40px; text-decoration: none; border-radius: 5px; font-weight: bold; font-size: 16px;">
                  Proceed with Hiring Process
                </a>
              </div>

              <p style="font-size: 16px; margin-bottom: 20px;">
                Click the button above to access your interview dashboard and proceed with the next steps.
              </p>

              <!-- What's Next Section -->
              <div style="background: #e8f4f8; padding: 20px; border-radius: 5px; margin: 25px 0;">
                <p style="margin-top: 0; font-weight: bold; color: #0c5460;">What's Next?</p>
                <ul style="margin: 10px 0; padding-left: 20px;">
                  <li style="margin: 8px 0; color: #0c5460;">Review the interview details</li>
                  <li style="margin: 8px 0; color: #0c5460;">Complete the assessment fee payment (₹499)</li>
                  <li style="margin: 8px 0; color: #0c5460;">Prepare for the MCQ test (30 minutes)</li>
                  <li style="margin: 8px 0; color: #0c5460;">Participate in the coding round (45 minutes)</li>
                </ul>
              </div>

              <p style="font-size: 14px; color: #666; margin-top: 30px; margin-bottom: 15px;">
                If you have any questions, please don't hesitate to reach out to us.
              </p>

              <p style="font-size: 14px; color: #666; margin-bottom: 0;">
                Best regards,<br>
                <strong>Shiksha NextGen Recruitment Team</strong>
              </p>
            </div>

            <!-- Footer -->
            <div style="text-align: center; padding: 20px; font-size: 12px; color: #999; border-top: 1px solid #ddd; margin-top: 20px;">
              <p style="margin: 0;">This is an automated message from Shiksha NextGen. Please do not reply to this email.</p>
              <p style="margin: 5px 0 0 0;">© 2024 Shiksha NextGen. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `,
    plainTextBody: `
Congratulations! You are Shortlisted – ${companyName}

Hi ${candidateName},

We are delighted to inform you that you have been shortlisted for the position of ${jobTitle} at ${companyName}.

Your profile perfectly matches our requirements, and we are impressed with your qualifications and experience. We would like to proceed to the next round of our hiring process.

Position: ${jobTitle}
Company: ${companyName}
Status: ✓ Shortlisted

Please visit the following link to proceed with the hiring process:
${fullLink}

What's Next?
- Review the interview details
- Complete the assessment fee payment (₹499)
- Prepare for the MCQ test (30 minutes)
- Participate in the coding round (45 minutes)

If you have any questions, please don't hesitate to reach out to us.

Best regards,
Shiksha NextGen Recruitment Team

---
This is an automated message from Shiksha NextGen. Please do not reply to this email.
© 2024 Shiksha NextGen. All rights reserved.
    `,
  };
};

// Generate rejection email
export const generateRejectionEmail = (
  candidateName: string,
  jobTitle: string,
  companyName: string,
  reason: string = 'MCQ Test'
): EmailTemplate => {
  return {
    subject: `Application Status Update – ${companyName}`,
    htmlBody: `
      <html>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); padding: 40px 20px; border-radius: 10px 10px 0 0; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 28px;">Application Status</h1>
            </div>

            <!-- Main Content -->
            <div style="background: #f9f9f9; padding: 40px 20px; border-radius: 0 0 10px 10px;">
              <p style="font-size: 16px; margin-bottom: 15px;">
                Hi <strong>${candidateName}</strong>,
              </p>

              <p style="font-size: 16px; margin-bottom: 20px;">
                Thank you for applying for the position of <strong>${jobTitle}</strong> at <strong>${companyName}</strong>. We appreciate the time and effort you invested in this application process.
              </p>

              <p style="font-size: 16px; margin-bottom: 20px;">
                After careful consideration of your profile and assessment results during the ${reason}, we regret to inform you that we will not be moving forward with your application at this time.
              </p>

              <!-- Details Box -->
              <div style="background: white; border-left: 4px solid #f5576c; padding: 20px; margin: 25px 0; border-radius: 5px;">
                <p style="margin: 0; font-size: 14px;"><strong>Position:</strong> ${jobTitle}</p>
                <p style="margin: 10px 0 0 0; font-size: 14px;"><strong>Company:</strong> ${companyName}</p>
                <p style="margin: 10px 0 0 0; font-size: 14px;"><strong>Status:</strong> <span style="color: #dc3545; font-weight: bold;">Not Selected</span></p>
              </div>

              <!-- Feedback Section -->
              <div style="background: #fff3cd; padding: 20px; border-radius: 5px; margin: 25px 0; border-left: 4px solid #ffc107;">
                <p style="margin-top: 0; font-weight: bold; color: #856404;">Feedback</p>
                <p style="margin: 10px 0; color: #856404;">
                  We encourage you to keep improving your technical skills and gain more hands-on experience. Consider working on projects and building a stronger portfolio.
                </p>
              </div>

              <p style="font-size: 16px; margin-bottom: 20px;">
                We appreciate your interest in ${companyName} and encourage you to apply for future positions that match your profile better.
              </p>

              <p style="font-size: 14px; color: #666; margin-top: 30px; margin-bottom: 15px;">
                If you have any questions or would like feedback on your application, please don't hesitate to reach out to us.
              </p>

              <p style="font-size: 14px; color: #666; margin-bottom: 0;">
                Best regards,<br>
                <strong>Shiksha NextGen Recruitment Team</strong>
              </p>
            </div>

            <!-- Footer -->
            <div style="text-align: center; padding: 20px; font-size: 12px; color: #999; border-top: 1px solid #ddd; margin-top: 20px;">
              <p style="margin: 0;">This is an automated message from Shiksha NextGen. Please do not reply to this email.</p>
              <p style="margin: 5px 0 0 0;">© 2024 Shiksha NextGen. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `,
    plainTextBody: `
Application Status Update – ${companyName}

Hi ${candidateName},

Thank you for applying for the position of ${jobTitle} at ${companyName}. We appreciate the time and effort you invested in this application process.

After careful consideration of your profile and assessment results during the ${reason}, we regret to inform you that we will not be moving forward with your application at this time.

Position: ${jobTitle}
Company: ${companyName}
Status: Not Selected

Feedback:
We encourage you to keep improving your technical skills and gain more hands-on experience. Consider working on projects and building a stronger portfolio.

We appreciate your interest in ${companyName} and encourage you to apply for future positions that match your profile better.

If you have any questions or would like feedback on your application, please don't hesitate to reach out to us.

Best regards,
Shiksha NextGen Recruitment Team

---
This is an automated message from Shiksha NextGen. Please do not reply to this email.
© 2024 Shiksha NextGen. All rights reserved.
    `,
  };
};

// Generate final selection email
export const generateSelectionEmail = (
  candidateName: string,
  jobTitle: string,
  companyName: string,
  ctaLink: string = '/dashboard/placement'
): EmailTemplate => {
  const fullLink = `${window.location.origin}${ctaLink}`;

  return {
    subject: `Congratulations! Selected as ${jobTitle} – ${companyName}`,
    htmlBody: `
      <html>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%); padding: 40px 20px; border-radius: 10px 10px 0 0; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 32px;">🎊 Congratulations!</h1>
            </div>

            <!-- Main Content -->
            <div style="background: #f9f9f9; padding: 40px 20px; border-radius: 0 0 10px 10px;">
              <p style="font-size: 16px; margin-bottom: 15px;">
                Hi <strong>${candidateName}</strong>,
              </p>

              <p style="font-size: 18px; margin-bottom: 20px; font-weight: bold; color: #11998e;">
                We are thrilled to offer you the position of <strong>${jobTitle}</strong> at <strong>${companyName}</strong>!
              </p>

              <p style="font-size: 16px; margin-bottom: 20px;">
                After reviewing all candidates who participated in our selection process, we found your profile to be the best fit for our team. We were impressed by your technical expertise, problem-solving skills, and overall performance in the assessment rounds.
              </p>

              <!-- Offer Details Box -->
              <div style="background: white; border-left: 4px solid #11998e; padding: 20px; margin: 25px 0; border-radius: 5px;">
                <p style="margin: 0; font-size: 14px;"><strong>Position:</strong> ${jobTitle}</p>
                <p style="margin: 10px 0 0 0; font-size: 14px;"><strong>Company:</strong> ${companyName}</p>
                <p style="margin: 10px 0 0 0; font-size: 14px;"><strong>Status:</strong> <span style="color: #28a745; font-weight: bold;">✓ Selected</span></p>
              </div>

              <!-- Next Steps -->
              <div style="background: #e8f5e9; padding: 20px; border-radius: 5px; margin: 25px 0; border-left: 4px solid #4caf50;">
                <p style="margin-top: 0; font-weight: bold; color: #2e7d32;">Next Steps</p>
                <ul style="margin: 10px 0; padding-left: 20px;">
                  <li style="margin: 8px 0; color: #2e7d32;">Review the offer letter (attached)</li>
                  <li style="margin: 8px 0; color: #2e7d32;">Complete the onboarding documentation</li>
                  <li style="margin: 8px 0; color: #2e7d32;">Schedule your joining date</li>
                  <li style="margin: 8px 0; color: #2e7d32;">Meet the team for orientation</li>
                </ul>
              </div>

              <!-- CTA Button -->
              <div style="text-align: center; margin: 30px 0;">
                <a href="${fullLink}" style="display: inline-block; background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%); color: white; padding: 14px 40px; text-decoration: none; border-radius: 5px; font-weight: bold; font-size: 16px;">
                  View Details & Next Steps
                </a>
              </div>

              <p style="font-size: 16px; margin-bottom: 20px;">
                We are excited to have you join our team and look forward to working with you to achieve great things together!
              </p>

              <p style="font-size: 14px; color: #666; margin-top: 30px; margin-bottom: 15px;">
                If you have any questions or need any clarification, please don't hesitate to reach out to us.
              </p>

              <p style="font-size: 14px; color: #666; margin-bottom: 0;">
                Once again, congratulations on your selection!<br>
                <strong>Shiksha NextGen Recruitment Team</strong>
              </p>
            </div>

            <!-- Footer -->
            <div style="text-align: center; padding: 20px; font-size: 12px; color: #999; border-top: 1px solid #ddd; margin-top: 20px;">
              <p style="margin: 0;">This is an automated message from Shiksha NextGen. Please do not reply to this email.</p>
              <p style="margin: 5px 0 0 0;">© 2024 Shiksha NextGen. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `,
    plainTextBody: `
Congratulations! Selected as ${jobTitle} – ${companyName}

Hi ${candidateName},

We are thrilled to offer you the position of ${jobTitle} at ${companyName}!

After reviewing all candidates who participated in our selection process, we found your profile to be the best fit for our team. We were impressed by your technical expertise, problem-solving skills, and overall performance in the assessment rounds.

Position: ${jobTitle}
Company: ${companyName}
Status: ✓ Selected

Next Steps:
- Review the offer letter (attached)
- Complete the onboarding documentation
- Schedule your joining date
- Meet the team for orientation

Please visit the following link for more details:
${fullLink}

We are excited to have you join our team and look forward to working with you to achieve great things together!

If you have any questions or need any clarification, please don't hesitate to reach out to us.

Once again, congratulations on your selection!

Best regards,
Shiksha NextGen Recruitment Team

---
This is an automated message from Shiksha NextGen. Please do not reply to this email.
© 2024 Shiksha NextGen. All rights reserved.
    `,
  };
};

// Email sending function (placeholder - needs backend integration)
export const sendEmail = async (
  toEmail: string,
  template: EmailTemplate
): Promise<{ success: boolean; messageId?: string; error?: string }> => {
  try {
    // TODO: Implement with actual email service (SendGrid, SMTP, or backend API)
    // For now, this is a placeholder that logs the email
    console.log('📧 Email to be sent:', {
      to: toEmail,
      subject: template.subject,
      html: template.htmlBody,
    });

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));

    // Store email in localStorage for demo purposes
    const sentEmails = JSON.parse(localStorage.getItem('sentEmails') || '[]');
    sentEmails.push({
      to: toEmail,
      subject: template.subject,
      sentAt: new Date().toISOString(),
      template: 'shortlist',
    });
    localStorage.setItem('sentEmails', JSON.stringify(sentEmails));

    return {
      success: true,
      messageId: `msg_${Date.now()}`,
    };
  } catch (error) {
    console.error('Error sending email:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
};

// Get email service config from environment
export const getEmailConfig = (): EmailConfig => {
  return {
    from: process.env.REACT_APP_EMAIL_FROM || 'noreply@shiksha-nextgen.com',
    fromName: 'Shiksha NextGen Recruitment',
    service: (process.env.REACT_APP_EMAIL_SERVICE as 'sendgrid' | 'smtp' | 'api') || 'api',
  };
};
