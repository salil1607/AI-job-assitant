import { useState, useEffect } from 'react';

/**
 * Custom hook for Chrome storage management
 */
export const useStorage = () => {
  const [jobData, setJobData] = useState([]);
  const [settings, setSettings] = useState({
    autoFill: true,
    notifications: true,
  });
  const [userProfile, setUserProfile] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // Load data from Chrome storage on mount
  useEffect(() => {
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

  // Save settings to storage
  const saveSettings = (newSettings) => {
    setSettings(newSettings);
    chrome.storage.local.set({ settings: newSettings });
  };

  // Save user profile to storage
  const saveUserProfile = (newProfile) => {
    setUserProfile(newProfile);
    chrome.storage.local.set({ userProfile: newProfile });
  };

  // Add job to storage
  const addJob = (jobInfo) => {
    const newJobData = [...jobData, jobInfo];
    setJobData(newJobData);
    chrome.storage.local.set({ jobData: newJobData });
  };

  return {
    jobData,
    settings,
    userProfile,
    saveSettings,
    saveUserProfile,
    addJob,
  };
};
