/**
 * Generate a template-based email for job applications
 */
export const generateTemplateEmail = (jobInfo, userProfile = {}) => {
  // Ensure we have valid data
  const title = jobInfo?.title || 'the position';
  const company = jobInfo?.company || 'your company';
  const location = jobInfo?.location || '';
  const userName = userProfile?.name || '[Your Name]';
  const userPhone = userProfile?.phone || '[Your Phone Number]';
  const userEmail = userProfile?.email || '[Your Email]';
  
  const subject = `Application for ${title} Position at ${company}`;
  
  const email = `Subject: ${subject}

Dear Hiring Manager,

I am writing to express my strong interest in the ${title} position at ${company}${location ? ` in ${location}` : ''}. I am excited about the opportunity to contribute to your team and believe my skills and experience align well with the requirements of this role.

I am particularly drawn to this opportunity because of ${company}'s reputation in the industry. I am confident that my background and enthusiasm make me a strong candidate for this position.

I would welcome the opportunity to discuss how my qualifications can benefit your team. I am available for an interview at your convenience and can be reached via this email${userProfile?.phone ? ` or phone` : ''}.

Thank you for considering my application. I look forward to hearing from you.

Best regards,
${userName}
${userPhone}
${userEmail}`;

  return email;
};
