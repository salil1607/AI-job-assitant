// AI Job Assistant - Content Script
// Plain JavaScript (no React needed for content scripts)

console.log('AI Job Assistant content script loaded');

// Listen for messages from popup or background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Content script received message:', request);

  switch (request.action) {
    case 'scanJobPosting':
      const jobInfo = scanJobPosting();
      sendResponse({ success: true, jobInfo });
      break;

    case 'fillApplication':
      fillApplicationForm(request.data);
      sendResponse({ success: true });
      break;

    default:
      sendResponse({ success: false, error: 'Unknown action' });
  }

  return true;
});

// Scan the current page for job posting information
function scanJobPosting() {
  const jobInfo = {
    url: window.location.href,
    title: extractJobTitle(),
    company: extractCompany(),
    location: extractLocation(),
    description: extractDescription(),
    salary: extractSalary(),
    emails: extractEmails(),
    scannedAt: new Date().toISOString()
  };

  console.log('Scanned job info:', jobInfo);
  return jobInfo;
}

// Extract job title from common selectors
function extractJobTitle() {
  const selectors = [
    'h1[class*="job"]',
    'h1[class*="title"]',
    '[data-testid*="job-title"]',
    '[class*="jobTitle"]',
    'h1',
    '.job-title',
    '#job-title'
  ];

  for (const selector of selectors) {
    const element = document.querySelector(selector);
    if (element && element.textContent.trim()) {
      return element.textContent.trim();
    }
  }

  return document.title || 'Unknown Title';
}

// Extract company name
function extractCompany() {
  const selectors = [
    '[class*="company"]',
    '[data-testid*="company"]',
    '[class*="employer"]',
    'a[href*="/company/"]',
    '.company-name'
  ];

  for (const selector of selectors) {
    const element = document.querySelector(selector);
    if (element && element.textContent.trim()) {
      return element.textContent.trim();
    }
  }

  return 'Unknown Company';
}

// Extract location
function extractLocation() {
  const selectors = [
    '[class*="location"]',
    '[data-testid*="location"]',
    '[class*="address"]',
    '.location'
  ];

  for (const selector of selectors) {
    const element = document.querySelector(selector);
    if (element && element.textContent.trim()) {
      return element.textContent.trim();
    }
  }

  return 'Unknown Location';
}

// Extract job description
function extractDescription() {
  const selectors = [
    '[class*="description"]',
    '[data-testid*="description"]',
    '[class*="job-details"]',
    '.description',
    '#job-description'
  ];

  for (const selector of selectors) {
    const element = document.querySelector(selector);
    if (element && element.textContent.trim()) {
      return element.textContent.trim().substring(0, 1000); // Limit to 1000 chars
    }
  }

  // Fallback: get main content
  const main = document.querySelector('main') || document.body;
  return main.textContent.trim().substring(0, 1000);
}

// Extract salary information
function extractSalary() {
  const salaryRegex = /\$[\d,]+(?:\s*-\s*\$[\d,]+)?(?:\s*(?:per|\/)\s*(?:hour|year|yr|annum))?/i;
  const bodyText = document.body.textContent;
  const match = bodyText.match(salaryRegex);
  
  return match ? match[0] : null;
}

// Extract email addresses from the page
function extractEmails() {
  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
  const bodyText = document.body.textContent;
  const htmlContent = document.body.innerHTML;
  
  // Find emails in text content
  const textEmails = bodyText.match(emailRegex) || [];
  
  // Find emails in mailto links
  const mailtoLinks = Array.from(document.querySelectorAll('a[href^="mailto:"]'));
  const mailtoEmails = mailtoLinks.map(link => {
    const href = link.getAttribute('href');
    return href.replace('mailto:', '').split('?')[0];
  });
  
  // Combine and deduplicate
  const allEmails = [...new Set([...textEmails, ...mailtoEmails])];
  
  // Filter out common noise/invalid emails
  const validEmails = allEmails.filter(email => {
    const lowerEmail = email.toLowerCase();
    return !lowerEmail.includes('example.com') && 
           !lowerEmail.includes('test.com') &&
           !lowerEmail.includes('placeholder') &&
           email.length < 100; // Reasonable email length
  });
  
  return validEmails;
}

// Auto-fill application form
function fillApplicationForm(data) {
  console.log('Attempting to fill application form with:', data);

  // Common input field patterns
  const fieldMappings = {
    name: ['name', 'fullname', 'full-name', 'applicant-name'],
    email: ['email', 'e-mail', 'mail'],
    phone: ['phone', 'telephone', 'mobile', 'cell'],
    resume: ['resume', 'cv', 'curriculum']
  };

  // Fill text inputs
  Object.keys(fieldMappings).forEach(fieldType => {
    const patterns = fieldMappings[fieldType];
    patterns.forEach(pattern => {
      const inputs = document.querySelectorAll(`input[name*="${pattern}"], input[id*="${pattern}"]`);
      inputs.forEach(input => {
        if (data[fieldType] && input.value === '') {
          input.value = data[fieldType];
          input.dispatchEvent(new Event('input', { bubbles: true }));
          input.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });
    });
  });

  showNotification('Form fields have been auto-filled!');
}

// Show in-page notification
function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'ai-job-assistant-notification';
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #667eea;
    color: white;
    padding: 16px 24px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 10000;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
    font-size: 14px;
    animation: slideIn 0.3s ease-out;
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease-out';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Initialize - add floating action button
function initFloatingButton() {
  const button = document.createElement('button');
  button.innerHTML = '🤖';
  button.title = 'AI Job Assistant';
  button.className = 'ai-job-assistant-fab';
  button.style.cssText = `
    position: fixed;
    bottom: 24px;
    right: 24px;
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: #667eea;
    color: white;
    border: none;
    font-size: 24px;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    z-index: 9999;
    transition: all 0.3s;
  `;

  button.addEventListener('mouseenter', () => {
    button.style.transform = 'scale(1.1)';
    button.style.boxShadow = '0 6px 16px rgba(102, 126, 234, 0.5)';
  });

  button.addEventListener('mouseleave', () => {
    button.style.transform = 'scale(1)';
    button.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)';
  });

  button.addEventListener('click', () => {
    const jobInfo = scanJobPosting();
    chrome.runtime.sendMessage({
      action: 'saveJobData',
      data: jobInfo
    }, (response) => {
      if (response.success) {
        showNotification('Job posting saved successfully! 🎉');
      }
    });
  });

  document.body.appendChild(button);
}

// Initialize on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initFloatingButton);
} else {
  initFloatingButton();
}
