import React, { useState, useEffect } from "react";
import { GoogleGenAI } from "@google/genai";

const Popup = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [jobData, setJobData] = useState([]);
  const [scannedData, setScannedData] = useState(null);
  const [emailDraft, setEmailDraft] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [settings, setSettings] = useState({
    autoFill: true,
    notifications: true,
  });
  const [userProfile, setUserProfile] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // Generate template-based email (fallback)
  function generateTemplateEmail(jobInfo) {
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
  }

  // Generate email draft using Gemini AI
  async function generateEmailDraft(jobInfo, useTemplate = false) {
    console.log("🚀 Starting email generation...");
    console.log("Job Info:", jobInfo);
    
    setIsGenerating(true);
    setEmailDraft(""); // Clear previous draft
    
    // If useTemplate is true, skip API call
    if (useTemplate) {
      console.log("📝 Using template-based generation");
      const templateEmail = generateTemplateEmail(jobInfo);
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
        const templateEmail = generateTemplateEmail(jobInfo);
        setEmailDraft(templateEmail);
        return templateEmail;
      }
      
      // For other errors, show error and fallback to template
      console.log("📝 Falling back to template due to error");
      const templateEmail = generateTemplateEmail(jobInfo);
      setEmailDraft(`Note: AI generation unavailable. Using template instead.\n\n${templateEmail}`);
      return null;
    } finally {
      setIsGenerating(false);
    }
  }
  useEffect(() => {
    // Load saved data from Chrome storage
    chrome.storage.local.get(["jobData", "settings", "userProfile"], (result) => {
      if (result.jobData) {
        setJobData(result.jobData);
      }
      if (result.settings) {
        setSettings(result.settings);
      }
      if (result.userProfile) {
        setUserProfile(result.userProfile);
      }
    });
  }, []);

  const saveSettings = (newSettings) => {
    setSettings(newSettings);
    chrome.storage.local.set({ settings: newSettings });
  };

  const saveUserProfile = (newProfile) => {
    setUserProfile(newProfile);
    chrome.storage.local.set({ userProfile: newProfile });
  };

  const handleScanPage = () => {
    console.log("🔍 Starting page scan...");
    
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      console.log("Current tab:", tabs[0]);
      
      chrome.tabs.sendMessage(
        tabs[0].id,
        { action: "scanJobPosting" },
        (response) => {
          console.log("Scan response:", response);
          
          if (response && response.jobInfo) {
            console.log("✅ Job info received:", response.jobInfo);
            setScannedData(response.jobInfo);
            
            // Save to job data
            const newJobData = [...jobData, response.jobInfo];
            setJobData(newJobData);
            chrome.storage.local.set({ jobData: newJobData });
            
            // Auto-generate email if emails detected
            if (response.jobInfo.emails && response.jobInfo.emails.length > 0) {
              console.log("📧 Emails found, generating draft...");
              generateEmailDraft(response.jobInfo);
            } else {
              console.log("⚠️ No emails found on page");
            }
          } else {
            console.error("❌ No response or job info");
          }
        }
      );
    });
  };

  const handleGenerateEmail = (useTemplate = false) => {
    if (scannedData) {
      generateEmailDraft(scannedData, useTemplate);
    }
  };

  const downloadEmail = () => {
    if (!emailDraft) return;
    
    const blob = new Blob([emailDraft], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `job-application-${scannedData?.company || 'draft'}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      alert("Copied to clipboard!");
    }).catch(err => {
      console.error("Failed to copy:", err);
    });
  };

  return (
    <div className="popup-container">
      <header className="popup-header">
        <h1>🤖 AI Job Assistant</h1>
        <p className="subtitle">Your smart job application companion</p>
      </header>

      <nav className="tabs">
        <button
          className={`tab ${activeTab === "home" ? "active" : ""}`}
          onClick={() => setActiveTab("home")}
        >
          Home
        </button>
        <button
          className={`tab ${activeTab === "jobs" ? "active" : ""}`}
          onClick={() => setActiveTab("jobs")}
        >
          Jobs ({jobData.length})
        </button>
        <button
          className={`tab ${activeTab === "settings" ? "active" : ""}`}
          onClick={() => setActiveTab("settings")}
        >
          Settings
        </button>
      </nav>

      <main className="popup-content">
        {activeTab === "home" && (
          <div className="tab-content">
            <div className="feature-card">
              <h2>Quick Actions</h2>
              <button
                className="action-button primary"
                onClick={handleScanPage}
                disabled={isGenerating}
              >
                📋 {isGenerating ? "Scanning..." : "Scan Current Page"}
              </button>
              <button className="action-button">
                ✨ Auto-fill Application
              </button>
              <button className="action-button">
                📝 Generate Cover Letter
              </button>
            </div>

            {scannedData && (
              <div className="scanned-data-card">
                <h3>📋 Scanned Job Details</h3>
                <div className="detail-item">
                  <strong>Title:</strong> {scannedData.title}
                </div>
                <div className="detail-item">
                  <strong>Company:</strong> {scannedData.company}
                </div>
                <div className="detail-item">
                  <strong>Location:</strong> {scannedData.location}
                </div>
                {scannedData.salary && (
                  <div className="detail-item">
                    <strong>Salary:</strong> {scannedData.salary}
                  </div>
                )}
                {scannedData.emails && scannedData.emails.length > 0 ? (
                  <div className="detail-item">
                    <strong>Email(s) Found:</strong>
                    <div className="email-list">
                      {scannedData.emails.map((email, idx) => (
                        <span key={idx} className="email-badge">
                          {email}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="detail-item">
                    <strong>Email(s):</strong> <span style={{color: '#999'}}>No emails detected</span>
                  </div>
                )}
                
                <div style={{marginTop: '12px', display: 'flex', gap: '8px', flexDirection: 'column'}}>
                  <button 
                    className="action-button primary"
                    onClick={() => handleGenerateEmail(false)}
                    disabled={isGenerating}
                  >
                    {isGenerating ? "✨ Generating..." : "✨ Generate with AI"}
                  </button>
                  <button 
                    className="action-button"
                    onClick={() => handleGenerateEmail(true)}
                    disabled={isGenerating}
                  >
                    📝 Use Template
                  </button>
                </div>
              </div>
            )}

            {emailDraft && (
              <div className="email-draft-card">
                <h3>✉️ Generated Email Draft</h3>
                <div className="email-content">
                  <pre>{emailDraft}</pre>
                </div>
                <div className="button-group">
                  <button 
                    className="action-button primary"
                    onClick={() => copyToClipboard(emailDraft)}
                  >
                    📋 Copy Email
                  </button>
                  <button 
                    className="action-button"
                    onClick={downloadEmail}
                  >
                    💾 Download
                  </button>
                  {scannedData?.emails && scannedData.emails.length > 0 && (
                    <a 
                      href={`mailto:${scannedData.emails[0]}?subject=${encodeURIComponent(emailDraft.split('\n')[0].replace('Subject: ', ''))}`}
                      className="action-button"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      📧 Open in Email Client
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="stats-card">
              <h3>Your Stats</h3>
              <div className="stat-item">
                <span className="stat-label">Jobs Saved:</span>
                <span className="stat-value">{jobData.length}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Applications:</span>
                <span className="stat-value">0</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "jobs" && (
          <div className="tab-content">
            <h2>Saved Jobs</h2>
            {jobData.length === 0 ? (
              <div className="empty-state">
                <p>No jobs saved yet.</p>
                <p className="hint">
                  Visit a job posting and click "Scan Current Page"
                </p>
              </div>
            ) : (
              <div className="jobs-list">
                {jobData.map((job, index) => (
                  <div key={index} className="job-card">
                    <h3>{job.title || "Untitled Job"}</h3>
                    <p className="company">{job.company || "Company N/A"}</p>
                    <p className="location">{job.location || "Location N/A"}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "settings" && (
          <div className="tab-content">
            <h2>Settings</h2>
            
            <div className="settings-group">
              <h3>👤 Your Profile</h3>
              <p className="info-text" style={{marginBottom: '12px'}}>
                This information will be used in your email templates
              </p>
              <div className="profile-form">
                <div className="form-group">
                  <label htmlFor="userName">Full Name</label>
                  <input
                    id="userName"
                    type="text"
                    className="form-input"
                    placeholder="John Doe"
                    value={userProfile.name}
                    onChange={(e) =>
                      saveUserProfile({ ...userProfile, name: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="userEmail">Email Address</label>
                  <input
                    id="userEmail"
                    type="email"
                    className="form-input"
                    placeholder="john.doe@example.com"
                    value={userProfile.email}
                    onChange={(e) =>
                      saveUserProfile({ ...userProfile, email: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="userPhone">Phone Number</label>
                  <input
                    id="userPhone"
                    type="tel"
                    className="form-input"
                    placeholder="+1 (555) 123-4567"
                    value={userProfile.phone}
                    onChange={(e) =>
                      saveUserProfile({ ...userProfile, phone: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="settings-group">
              <h3>⚙️ Preferences</h3>
              <div className="setting-item">
                <label>
                  <input
                    type="checkbox"
                    checked={settings.autoFill}
                    onChange={(e) =>
                      saveSettings({ ...settings, autoFill: e.target.checked })
                    }
                  />
                  <span>Enable Auto-fill</span>
                </label>
              </div>
              <div className="setting-item">
                <label>
                  <input
                    type="checkbox"
                    checked={settings.notifications}
                    onChange={(e) =>
                      saveSettings({
                        ...settings,
                        notifications: e.target.checked,
                      })
                    }
                  />
                  <span>Enable Notifications</span>
                </label>
              </div>
            </div>

            <div className="settings-section">
              <h3>About</h3>
              <p className="info-text">AI Job Assistant v1.0.0</p>
              <p className="info-text">
                Built with React & Chrome Extension API
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Popup;
