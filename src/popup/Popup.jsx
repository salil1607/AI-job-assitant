import React, { useState } from "react";
import { useStorage } from "./hooks/useStorage";
import { useEmailGenerator } from "./hooks/useEmailGenerator";
import { usePageScanner } from "./hooks/usePageScanner";
import { downloadTextFile, copyToClipboard } from "./utils/fileUtils";
import HomeTab from "./components/HomeTab";
import JobsTab from "./components/JobsTab";
import SettingsTab from "./components/SettingsTab";

const Popup = () => {
  const [activeTab, setActiveTab] = useState("home");
  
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
            isGenerating={isGenerating}
            jobData={jobData}
            onScanPage={scanPage}
            onGenerateEmail={handleGenerateEmail}
            onCopyEmail={copyToClipboard}
            onDownloadEmail={handleDownloadEmail}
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
