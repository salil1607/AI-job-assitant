import React, { useState, useEffect } from "react";
import { GoogleGenAI } from "@google/genai";

const Popup = () => {
  async function main() {
    console.log("Main function called!");
    console.log("API Key:", process.env.REACT_APP_GEMINI_API_KEY ? "Found" : "Missing");
    
    const ai = new GoogleGenAI({
      apiKey: process.env.REACT_APP_GEMINI_API_KEY,
      vertexai: false,
    });

    try {
      console.log("Sending request to Gemini API...");
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "What is a next js",
      });
      console.log("Response received:", response);
    } catch (err) {
      console.error("Error generating content:", err);
    }
  }

  const [activeTab, setActiveTab] = useState("home");
  const [jobData, setJobData] = useState([]);
  const [settings, setSettings] = useState({
    autoFill: true,
    notifications: true,
  });
  useEffect(() => {
    // Load saved data from Chrome storage
    chrome.storage.local.get(["jobData", "settings"], (result) => {
      if (result.jobData) {
        setJobData(result.jobData);
      }
      if (result.settings) {
        setSettings(result.settings);
      }
    });
  }, []);

  const saveSettings = (newSettings) => {
    setSettings(newSettings);
    chrome.storage.local.set({ settings: newSettings });
  };

  const handleScanPage = () => {

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(
        tabs[0].id,
        { action: "scanJobPosting" },
        (response) => {
          if (response && response.jobInfo) {
            const newJobData = [...jobData, response.jobInfo];
            setJobData(newJobData);
            chrome.storage.local.set({ jobData: newJobData });
          }
        }
      );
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
                onClick={main}
              >
                📋 Scan Current Page
              </button>
              <button className="action-button">
                ✨ Auto-fill Application
              </button>
              <button className="action-button">
                📝 Generate Cover Letter
              </button>
            </div>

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
