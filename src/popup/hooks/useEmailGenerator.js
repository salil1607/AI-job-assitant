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
    console.log("🚀 Starting email generation...");
    console.log("Job Info:", jobInfo);
    
    setIsGenerating(true);
    setEmailDraft(""); // Clear previous draft
    
    // If useTemplate is true, skip API call
    if (useTemplate) {
      console.log("📝 Using template-based generation");
      const templateEmail = generateTemplateEmail(jobInfo, userProfile);
      setEmailDraft(templateEmail);
      setIsGenerating(false);
      return templateEmail;
    }
    
    const ai = new GoogleGenAI({
      apiKey: process.env.REACT_APP_GEMINI_API_KEY,
      vertexai: false,
    });

    try {
      const prompt = `Generate a professional and concise job application email based on the following job details:

Job Title: ${jobInfo.title || 'Not specified'}
Company: ${jobInfo.company || 'Not specified'}
Location: ${jobInfo.location || 'Not specified'}
${jobInfo.salary ? `Salary: ${jobInfo.salary}` : ''}

Requirements:
- Keep it professional but friendly
- Express strong interest in the position
- Mention relevant qualifications (keep general)
- Request next steps or an interview
- Keep it under 200 words
- Include a proper subject line at the beginning in format "Subject: [subject text]"

Generate only the email content without any additional explanation.`;

      console.log("📤 Sending request to Gemini AI...");
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      console.log("📥 Response received:", response);
      
      const emailText = response.candidates?.[0]?.content?.parts?.[0]?.text || "Unable to generate email draft.";
      console.log("✅ Generated email:", emailText);
      
      setEmailDraft(emailText);
      return emailText;
    } catch (err) {
      console.error("❌ Error generating email:", err);
      
      // Check if it's a rate limit error
      if (err.message && (err.message.includes('429') || err.message.includes('quota') || err.message.includes('RESOURCE_EXHAUSTED'))) {
        console.log("⚠️ Rate limit hit, falling back to template");
        const templateEmail = generateTemplateEmail(jobInfo, userProfile);
        setEmailDraft(templateEmail);
        return templateEmail;
      }
      
      // For other errors, show error and fallback to template
      console.log("📝 Falling back to template due to error");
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
