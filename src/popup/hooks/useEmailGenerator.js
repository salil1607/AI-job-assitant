import { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { generateTemplateEmail } from '../utils/emailTemplates';

/**
 * Custom hook for email generation with AI and template fallback
 */
export const useEmailGenerator = (userProfile) => {
  const [emailDraft, setEmailDraft] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const generateEmailDraft = async (jobInfo, useTemplate = false) => {
    
    setIsGenerating(true);
    setEmailDraft(""); // Clear previous draft
    
    // If useTemplate is true, skip API call
    if (useTemplate) {
      try {
        const templateEmail = generateTemplateEmail(jobInfo, userProfile);
        setEmailDraft(templateEmail);
        setIsGenerating(false);
        return templateEmail;
      } catch (error) {
        console.error("❌ Error generating template:", error);
        setEmailDraft("Error generating template. Please try again.");
        setIsGenerating(false);
        return null;
      }
    }
    
    const ai = new GoogleGenAI({
      apiKey: process.env.REACT_APP_GEMINI_API_KEY,
      vertexai: false,
    });

    try {
      // Build user info section
      const userInfo = userProfile?.name || userProfile?.email || userProfile?.phone 
        ? `\nApplicant Information:
Name: ${userProfile?.name || '[Include applicant name]'}
Email: ${userProfile?.email || '[Include applicant email]'}
Phone: ${userProfile?.phone || '[Include applicant phone]'}`
        : '\nNote: Sign the email with placeholder contact information.';

      const prompt = `Generate a professional and concise job application email based on the following details:

Job Title: ${jobInfo.title || 'Not specified'}
Company: ${jobInfo.company || 'Not specified'}
Location: ${jobInfo.location || 'Not specified'}
${jobInfo.salary ? `Salary: ${jobInfo.salary}` : ''}${userInfo}

Requirements:
- Keep it professional but friendly
- Express strong interest in the position
- Mention relevant qualifications (keep general)
- Request next steps or an interview
- Keep it under 200 words
- Include a proper subject line at the beginning in format "Subject: [subject text]"
- Sign off with the applicant's name and contact details provided above
- Format the signature properly with name on one line, phone on next line, email on next line

Generate only the email content without any additional explanation.`;
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });
      
      let emailText = response.candidates?.[0]?.content?.parts?.[0]?.text || "Unable to generate email draft.";
      
      // Check if signature already exists (case-insensitive check for name)
      const nameInEmail = userProfile?.name && emailText.toLowerCase().includes(userProfile.name.toLowerCase());
      
      if (nameInEmail) {
        // Signature already exists, just clean up any duplicate closing
        // Remove duplicate "Best regards" if both Sincerely and Best regards exist
        const lines = emailText.split('\n');
        const sincerelyIndex = lines.findIndex(line => /^(Sincerely|Best regards|Regards|Kind regards|Warm regards),?\s*$/i.test(line.trim()));
        
        if (sincerelyIndex !== -1) {
          // Find if there's another closing after this one
          const secondClosingIndex = lines.findIndex((line, idx) => 
            idx > sincerelyIndex + 4 && /^(Sincerely|Best regards|Regards|Kind regards|Warm regards),?\s*$/i.test(line.trim())
          );
          
          if (secondClosingIndex !== -1) {
            // Remove the second closing and everything after it
            emailText = lines.slice(0, secondClosingIndex).join('\n');
          }
        }
      } else if (userProfile?.name) {
        // User info not in email, remove generic signature and add real one
        emailText = emailText.replace(/\n\n(Best regards|Sincerely|Regards|Kind regards|Warm regards),?\n\[.*?\][\s\S]*?$/i, '');
        const signature = `\n\nBest regards,\n${userProfile.name}${userProfile.phone ? `\n${userProfile.phone}` : ''}${userProfile.email ? `\n${userProfile.email}` : ''}`;
        emailText += signature;
      }
          
      setEmailDraft(emailText);
      return emailText;
    } catch (err) {
      if (err.message && (err.message.includes('429') || err.message.includes('quota') || err.message.includes('RESOURCE_EXHAUSTED'))) {
        const templateEmail = generateTemplateEmail(jobInfo, userProfile);
        setEmailDraft(templateEmail);
        return templateEmail;
      }
      
      const templateEmail = generateTemplateEmail(jobInfo, userProfile);
      setEmailDraft(`Note: AI generation unavailable. Using template instead.\n\n${templateEmail}`);
      return null;
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    emailDraft,
    isGenerating,
    generateEmailDraft,
  };
};
