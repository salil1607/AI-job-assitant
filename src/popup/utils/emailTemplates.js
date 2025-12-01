/**
 * Generate a template-based email for job applications
 */
export const generateTemplateEmail = (jobInfo, userProfile = {}) => {
  // Ensure we have valid data
  const title = jobInfo?.title || 'the position';
  const company = jobInfo?.company || 'your company';
  const location = jobInfo?.location || '';
  const salary = jobInfo?.salary || '';
  const description = jobInfo?.description || '';
  const userName = userProfile?.name || '[Your Name]';
  const userPhone = userProfile?.phone || '[Your Phone Number]';
  const userEmail = userProfile?.email || '[Your Email]';
  
  // Extract key skills/requirements from description if available
  let keySkills = '';
  if (description) {
    const descLower = description.toLowerCase();
    const skills = [];
    
    // Common tech skills to look for
    const techKeywords = ['react', 'javascript',"React native", 'typescript', 'python', 'java', 'node', 'aws', 'docker', 'kubernetes'];
    techKeywords.forEach(skill => {
      if (descLower.includes(skill)) {
        skills.push(skill.charAt(0).toUpperCase() + skill.slice(1));
      }
    });
    
    if (skills.length > 0) {
      keySkills = ` I noticed the role requires expertise in ${skills.slice(0, 3).join(', ')}, which aligns well with my background.`;
    }
  }
  
  const subject = `Application for ${title} - ${userName}`;
  
  const email = `Subject: ${subject}

Dear Hiring Manager,

I am writing to express my strong interest in the ${title} position at ${company}${location ? `, located in ${location}` : ''}.${salary ? ` The compensation range of ${salary} is competitive and aligns with my expectations.` : ''}

${keySkills ? keySkills : `I am excited about the opportunity to contribute to your team and believe my skills and experience make me a strong fit for this role.`} I am particularly drawn to ${company} and would be eager to bring my expertise to your organization.

I am confident that I can make valuable contributions to your team and would welcome the opportunity to discuss how my qualifications align with your needs. I am available for an interview at your earliest convenience.

Thank you for considering my application. I look forward to the opportunity to speak with you further about this exciting position.

Best regards,
${userName}
${userPhone}
${userEmail}`;

  return email;
};
