import React, { useState } from "react";
import { useStorage } from "./hooks/useStorage";
import { useEmailGenerator } from "./hooks/useEmailGenerator";
import { usePageScanner } from "./hooks/usePageScanner";
import { downloadTextFile, copyToClipboard } from "./utils/fileUtils";
import { generateCoverLetter, generateTemplateCoverLetter } from "./utils/coverLetterGenerator";
import HomeTab from "./components/HomeTab";
import JobsTab from "./components/JobsTab";
import SettingsTab from "./components/SettingsTab";

const Popup = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [coverLetter, setCoverLetter] = useState("");
  const [isGeneratingCover, setIsGeneratingCover] = useState(false);
  
  // Custom hooks
  const { 
    jobData, 
    settings, 
    userProfile, 
    saveSettings, 
    saveUserProfile, 
    addJob 
  } = useStorage();
  
  const { 
    emailDraft, 
    isGenerating, 
    generateEmailDraft 
  } = useEmailGenerator(userProfile);
  
  const { scannedData, scanPage } = usePageScanner((jobInfo) => {
    // Callback when job is scanned
    addJob(jobInfo);
    
    // Auto-generate email if emails detected
    if (jobInfo.emails && jobInfo.emails.length > 0) {
      console.log("📧 Emails found, generating draft...");
      generateEmailDraft(jobInfo);
    } else {
      console.log("⚠️ No emails found on page");
    }
  });

  // Event handlers
  const handleGenerateEmail = (useTemplate = false) => {
    if (scannedData) {
      generateEmailDraft(scannedData, useTemplate);
    }
  };

  const handleDownloadEmail = () => {
    const filename = `job-application-${scannedData?.company || 'draft'}.txt`;
    downloadTextFile(emailDraft, filename);
  };

  const handleAutoFill = () => {
    if (!userProfile?.name || !userProfile?.email || !userProfile?.phone) {
      alert('Please complete your profile in Settings first!');
      setActiveTab('settings');
      return;
    }

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(
        tabs[0].id,
        { 
          action: "fillApplication",
          data: userProfile
        },
        (response) => {
          if (response?.success) {
            alert('✅ Application form auto-filled successfully!');
          } else {
            alert('⚠️ Could not auto-fill. Make sure you are on an application form.');
          }
        }
      );
    });
  };

  const handleGenerateCoverLetter = async () => {
    if (!scannedData) {
      alert('Please scan a job posting first!');
      return;
    }

    setIsGeneratingCover(true);
    setCoverLetter(""); // Clear previous

    try {
      let generatedLetter;
      
      try {
        // Try AI generation first
        generatedLetter = await generateCoverLetter(scannedData, userProfile);
      } catch (error) {
        console.error('AI generation failed, using template:', error);
        // Fallback to template
        generatedLetter = generateTemplateCoverLetter(scannedData, userProfile);
      }
      
      if (generatedLetter) {
        setCoverLetter(generatedLetter);
      }
    } catch (error) {
      console.error('Cover letter generation failed:', error);
      alert('❌ Failed to generate cover letter. Please try again.');
    } finally {
      setIsGeneratingCover(false);
    }
  };

  const handleDownloadCoverLetter = () => {
    const filename = `cover-letter-${scannedData.company?.replace(/[^a-z0-9]/gi, '-')}-${scannedData.title?.replace(/[^a-z0-9]/gi, '-')}.txt`;
    downloadTextFile(coverLetter, filename);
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
          <HomeTab
            scannedData={scannedData}
            emailDraft={emailDraft}
            coverLetter={coverLetter}
            isGenerating={isGenerating}
            isGeneratingCover={isGeneratingCover}
            jobData={jobData}
            userProfile={userProfile}
            onScanPage={scanPage}
            onGenerateEmail={handleGenerateEmail}
            onCopyEmail={copyToClipboard}
            onDownloadEmail={handleDownloadEmail}
            onAutoFill={handleAutoFill}
            onGenerateCoverLetter={handleGenerateCoverLetter}
            onCopyCoverLetter={() => copyToClipboard(coverLetter)}
            onDownloadCoverLetter={handleDownloadCoverLetter}
          />
        )}

        {activeTab === "jobs" && <JobsTab jobData={jobData} />}

        {activeTab === "settings" && (
          <SettingsTab
            settings={settings}
            userProfile={userProfile}
            onSaveSettings={saveSettings}
            onSaveUserProfile={saveUserProfile}
          />
        )}
      </main>
    </div>
  );
};

export default Popup;
