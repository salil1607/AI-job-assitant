/**
 * Generate a template-based email for job applications
 */
export const generateTemplateEmail = (jobInfo, userProfile) => {
  const subject = `Application for ${jobInfo.title} Position at ${jobInfo.company}`;
  
  const email = `Subject: ${subject}

Dear Hiring Manager,

I am writing to express my strong interest in the ${jobInfo.title} position at ${jobInfo.company}${jobInfo.location ? ` in ${jobInfo.location}` : ''}. I am excited about the opportunity to contribute to your team and believe my skills and experience align well with the requirements of this role.

I am particularly drawn to this opportunity because of ${jobInfo.company}'s reputation in the industry. I am confident that my background and enthusiasm make me a strong candidate for this position.

I would welcome the opportunity to discuss how my qualifications can benefit your team. I am available for an interview at your convenience and can be reached via this email${userProfile.phone ? ` or phone` : ''}.

Thank you for considering my application. I look forward to hearing from you.

Best regards,
${userProfile.name || '[Your Name]'}${userProfile.phone ? `\n${userProfile.phone}` : '\n[Your Phone Number]'}${userProfile.email ? `\n${userProfile.email}` : '\n[Your Email]'}`;

  return email;
};
