import { useState } from 'react';

/**
 * Custom hook for scanning job pages
 */
export const usePageScanner = (onJobScanned) => {
  const [scannedData, setScannedData] = useState(null);

  const scanPage = () => {
    console.log("🔍 Starting page scan...");
    
    // Clear previous scanned data immediately
    setScannedData(null);
    
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      console.log("Current tab:", tabs[0]);
      
      chrome.tabs.sendMessage(
        tabs[0].id,
        { action: "scanJobPosting" },
        (response) => {
          console.log("Scan response:", response);
          
          if (response && response.jobInfo) {
            console.log("✅ Job info received:", response.jobInfo);
            // Set fresh data with timestamp to force re-render
            setScannedData({
              ...response.jobInfo,
              _scanId: Date.now() // Unique ID to force component update
            });
            
            // Call the callback if provided
            if (onJobScanned) {
              onJobScanned(response.jobInfo);
            }
          } else {
            console.error("❌ No response or job info");
          }
        }
      );
    });
  };

  return {
    scannedData,
    scanPage,
  };
};
