import { GoogleGenAI } from "@google/genai";

/**
 * Generate a professional cover letter using AI
 */
export const generateCoverLetter = async (jobInfo, userProfile) => {
  const ai = new GoogleGenAI({
    apiKey: process.env.REACT_APP_GEMINI_API_KEY,
    vertexai: false,
  });

  const userName = userProfile?.name || '[Your Name]';
  const userEmail = userProfile?.email || '[Your Email]';
  const userPhone = userProfile?.phone || '[Your Phone]';

  const prompt = `Generate a professional cover letter for a job application.

JOB DETAILS:
- Position: ${jobInfo.title || 'Not specified'}
- Company: ${jobInfo.company || 'Not specified'}
- Location: ${jobInfo.location || 'Not specified'}
${jobInfo.salary ? `- Salary Range: ${jobInfo.salary}` : ''}
${jobInfo.description ? `\nJob Requirements:\n${jobInfo.description.substring(0, 1000)}` : ''}

APPLICANT:
- Name: ${userName}
- Email: ${userEmail}
- Phone: ${userPhone}

INSTRUCTIONS:
Write a compelling, professional cover letter with the following structure:

1. Header:
   ${userName}
   ${userEmail}
   ${userPhone}
   [Current Date]
   
   Hiring Manager
   ${jobInfo.company}
   ${jobInfo.location}

2. Opening Paragraph:
   - Express enthusiasm for the ${jobInfo.title} position
   - Mention how you learned about the opportunity
   - Brief statement of why you're a strong candidate

3. Body Paragraphs (2-3 paragraphs):
   - Highlight 3-4 specific relevant skills and experiences that match the job requirements
   - Provide concrete examples of achievements (use placeholders if needed)
   - Demonstrate knowledge of the company and why you want to work there
   - Show passion for the industry/field

4. Closing Paragraph:
   - Summarize your qualifications
   - Express enthusiasm for interview
   - Thank them for consideration
   - Indicate availability for discussion

5. Professional closing:
   Sincerely,
   ${userName}

Keep the tone professional, confident, and personable.
Length: 300-400 words.
Generate ONLY the cover letter. No explanations or notes.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const coverLetter = response.candidates?.[0]?.content?.parts?.[0]?.text || 
      "Unable to generate cover letter.";
    
    return coverLetter;
  } catch (error) {
    console.error('Error generating cover letter:', error);
    throw error;
  }
};

/**
 * Generate a template-based cover letter
 */
export const generateTemplateCoverLetter = (jobInfo, userProfile) => {
  const userName = userProfile?.name || '[Your Name]';
  const userEmail = userProfile?.email || '[Your Email]';
  const userPhone = userProfile?.phone || '[Your Phone]';
  const today = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return `${userName}
${userEmail}
${userPhone}
${today}

Hiring Manager
${jobInfo.company || '[Company Name]'}
${jobInfo.location || '[Location]'}

Dear Hiring Manager,

I am writing to express my strong interest in the ${jobInfo.title || '[Position]'} position at ${jobInfo.company || '[Company]'}. With my relevant experience and skills, I am confident that I would be a valuable addition to your team.

Throughout my career, I have developed expertise in areas that align closely with the requirements of this role. I am particularly drawn to ${jobInfo.company}'s reputation in the industry and would be excited to contribute to your continued success.

My background includes:
• Strong technical and problem-solving abilities
• Proven track record of delivering high-quality results
• Excellent communication and collaboration skills
• Passion for continuous learning and professional development

I am impressed by ${jobInfo.company}'s commitment to excellence and innovation. The opportunity to work on challenging projects while contributing to your team's goals is exactly what I am seeking at this stage of my career.

I would welcome the opportunity to discuss how my qualifications and enthusiasm can benefit ${jobInfo.company}. Thank you for considering my application. I look forward to the possibility of speaking with you further about this exciting opportunity.

Sincerely,
${userName}`;
};
