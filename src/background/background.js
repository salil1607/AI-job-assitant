// Background service worker for Chrome extension
console.log('AI Job Assistant background script loaded');

// Listen for installation
chrome.runtime.onInstalled.addListener(() => {
  console.log('AI Job Assistant installed');
  
  // Initialize default settings
  chrome.storage.local.set({
    settings: {
      autoFill: true,
      notifications: true
    },
    jobData: []
  });
});

// Listen for messages from content scripts or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Message received:', request);

  switch (request.action) {
    case 'saveJobData':
      handleSaveJobData(request.data, sendResponse);
      return true; // Keep message channel open for async response

    case 'getJobData':
      handleGetJobData(sendResponse);
      return true;

    case 'analyzeJobPosting':
      handleAnalyzeJobPosting(request.data, sendResponse);
      return true;

    default:
      sendResponse({ success: false, error: 'Unknown action' });
  }
});

// Handle saving job data
function handleSaveJobData(data, sendResponse) {
  chrome.storage.local.get(['jobData'], (result) => {
    const jobData = result.jobData || [];
    jobData.push({
      ...data,
      savedAt: new Date().toISOString()
    });

    chrome.storage.local.set({ jobData }, () => {
      sendResponse({ success: true, data: jobData });
      
      // Show notification if enabled
      chrome.storage.local.get(['settings'], (result) => {
        if (result.settings?.notifications) {
          chrome.notifications.create({
            type: 'basic',
            iconUrl: 'icons/icon128.png',
            title: 'Job Saved',
            message: `${data.title || 'Job posting'} has been saved!`
          });
        }
      });
    });
  });
}

// Handle retrieving job data
function handleGetJobData(sendResponse) {
  chrome.storage.local.get(['jobData'], (result) => {
    sendResponse({ success: true, data: result.jobData || [] });
  });
}

// Handle analyzing job posting
function handleAnalyzeJobPosting(data, sendResponse) {
  // This is where you would integrate with an AI API
  // For now, returning mock analysis
  const analysis = {
    keywords: extractKeywords(data.description || ''),
    requiredSkills: extractSkills(data.description || ''),
    matchScore: calculateMatchScore(data),
    recommendations: generateRecommendations(data)
  };

  sendResponse({ success: true, analysis });
}

// Helper functions
function extractKeywords(text) {
  // Simple keyword extraction (can be enhanced with AI)
  const commonWords = ['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for'];
  const words = text.toLowerCase().split(/\W+/);
  const keywords = {};
  
  words.forEach(word => {
    if (word.length > 3 && !commonWords.includes(word)) {
      keywords[word] = (keywords[word] || 0) + 1;
    }
  });

  return Object.entries(keywords)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([word]) => word);
}

function extractSkills(text) {
  // Common tech skills to look for
  const techSkills = [
    'javascript', 'python', 'java', 'react', 'angular', 'vue',
    'node', 'docker', 'kubernetes', 'aws', 'azure', 'gcp',
    'sql', 'mongodb', 'postgresql', 'git', 'agile', 'scrum'
  ];

  const textLower = text.toLowerCase();
  return techSkills.filter(skill => textLower.includes(skill));
}

function calculateMatchScore(data) {
  // Simple match score calculation (can be enhanced with AI)
  let score = 0;
  if (data.title) score += 20;
  if (data.company) score += 20;
  if (data.description) score += 30;
  if (data.location) score += 10;
  if (data.salary) score += 20;
  
  return Math.min(score, 100);
}

function generateRecommendations(data) {
  const recommendations = [];
  
  if (!data.description || data.description.length < 100) {
    recommendations.push('Job description is incomplete. Try to gather more information.');
  }
  
  if (!data.salary) {
    recommendations.push('Salary information is not available. Consider researching market rates.');
  }
  
  recommendations.push('Tailor your resume to match the job requirements.');
  recommendations.push('Prepare specific examples that demonstrate relevant skills.');
  
  return recommendations;
}

// Handle context menu (right-click) actions
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'saveJobPosting',
    title: 'Save Job Posting with AI Assistant',
    contexts: ['page', 'selection']
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'saveJobPosting') {
    chrome.tabs.sendMessage(tab.id, { action: 'scanJobPosting' });
  }
});
