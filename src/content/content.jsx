// AI Job Assistant - Content Script
// Plain JavaScript (no React needed for content scripts)

console.log('AI Job Assistant content script loaded');

// Show notification to user
function showNotification(message) {
  const notification = document.createElement('div');
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #4CAF50;
    color: white;
    padding: 12px 20px;
    border-radius: 4px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    z-index: 10000;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 14px;
  `;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.transition = 'opacity 0.3s';
    notification.style.opacity = '0';
    setTimeout(() => notification.remove(), 300);
  }, 2000);
}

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

// Get the most relevant context element for scanning
function getContextElement() {
  // Priority 1: User has selected text (at least 50 characters)
  const selection = window.getSelection();
  if (selection && selection.rangeCount > 0 && selection.toString().trim().length >= 50) {
    const range = selection.getRangeAt(0);
    const container = range.commonAncestorContainer.nodeType === 1 
      ? range.commonAncestorContainer 
      : range.commonAncestorContainer.parentElement;
    
    // Find the closest meaningful container (article, section, div with job-related classes)
    let parent = container;
    while (parent && parent !== document.body) {
      const classes = parent.className || '';
      const role = parent.getAttribute('role') || '';
      
      if (parent.tagName === 'ARTICLE' || 
          parent.tagName === 'SECTION' ||
          classes.includes('job') ||
          classes.includes('posting') ||
          classes.includes('listing') ||
          role === 'article') {
        console.log('📍 Found selection container:', parent.tagName, parent.className);
        return { element: parent, source: 'selection' };
      }
      parent = parent.parentElement;
    }
    
    console.log('📍 Using selection parent:', container);
    return { element: container, source: 'selection' };
  }
  
  // Priority 2: Find the visible job posting in viewport
  const jobSelectors = [
    'article[class*="job"]',
    'div[class*="job-detail"]',
    'section[class*="job"]',
    'div[class*="posting"]',
    '[role="article"]',
    'main article',
    'main section'
  ];
  
  for (const selector of jobSelectors) {
    const elements = document.querySelectorAll(selector);
    for (const element of elements) {
      const rect = element.getBoundingClientRect();
      // Check if element is in viewport and has substantial height
      if (rect.top < window.innerHeight && rect.bottom > 0 && rect.height > 200) {
        console.log('📍 Found visible job element:', selector);
        return { element: element, source: 'viewport' };
      }
    }
  }
  
  // Priority 3: Look for main content area
  const mainElement = document.querySelector('main') || 
                       document.querySelector('[role="main"]') ||
                       document.querySelector('article');
  
  if (mainElement) {
    console.log('📍 Using main content area');
    return { element: mainElement, source: 'main' };
  }
  
  // Fallback: document body
  console.log('⚠️ Falling back to full page scan');
  return { element: document.body, source: 'page' };
}

// Scan the current page for job posting information
function scanJobPosting() {
  const { element: contextContainer, source } = getContextElement();
  
  // Show appropriate notification
  const messages = {
    'selection': '🎯 Scanning from your selection...',
    'viewport': '👁️ Scanning visible job posting...',
    'main': '📄 Scanning main content...',
    'page': '🌐 Scanning entire page...'
  };
  
  showNotification(messages[source]);
  console.log(`Scanning from: ${source}`, contextContainer);
  
  const jobInfo = {
    url: window.location.href,
    title: extractJobTitle(contextContainer),
    company: extractCompany(contextContainer),
    location: extractLocation(contextContainer),
    description: extractDescription(contextContainer),
    salary: extractSalary(contextContainer),
    emails: extractEmails(contextContainer),
    scannedAt: new Date().toISOString(),
    scannedFrom: source
  };

  console.log('✅ Scanned job info:', jobInfo);
  return jobInfo;
}

// Helper function to search within context
function searchInContext(contextContainer, selectors) {
  // Try context-specific search first
  for (const selector of selectors) {
    const element = contextContainer.querySelector(selector);
    if (element && element.textContent.trim()) {
      return element.textContent.trim();
    }
  }
  
  // Fallback to document-wide search if context search fails
  if (contextContainer !== document.body) {
    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element && element.textContent.trim()) {
        return element.textContent.trim();
      }
    }
  }
  
  return null;
}

// Extract job title from common selectors
function extractJobTitle(contextContainer = document.body) {
  const selectors = [
    'h1[class*="job"]',
    'h1[class*="title"]',
    '[data-testid*="job-title"]',
    '[class*="jobTitle"]',
    'h1',
    '.job-title',
    '#job-title'
  ];

  return searchInContext(contextContainer, selectors) || document.title || 'Unknown Title';
}

// Extract company name
function extractCompany(contextContainer = document.body) {
  const selectors = [
    '[class*="company"]',
    '[data-testid*="company"]',
    '[class*="employer"]',
    'a[href*="/company/"]',
    '.company-name'
  ];

  return searchInContext(contextContainer, selectors) || 'Unknown Company';
}

// Extract location
function extractLocation(contextContainer = document.body) {
  const selectors = [
    '[class*="location"]',
    '[data-testid*="location"]',
    '[class*="address"]',
    '.location'
  ];

  return searchInContext(contextContainer, selectors) || 'Unknown Location';
}

// Extract job description
function extractDescription(contextContainer = document.body) {
  const selectors = [
    '[class*="description"]',
    '[data-testid*="description"]',
    '[class*="job-details"]',
    '.description',
    '#job-description'
  ];

  const result = searchInContext(contextContainer, selectors);
  if (result) {
    return result.substring(0, 1000); // Limit to 1000 chars
  }

  // Fallback: get main content from context
  const content = contextContainer.textContent || '';
  return content.trim().substring(0, 1000);
}

// Extract salary information
function extractSalary(contextContainer = document.body) {
  const salaryRegex = /\$[\d,]+(?:\s*-\s*\$[\d,]+)?(?:\s*(?:per|\/)\s*(?:hour|year|yr|annum))?/i;
  const containerText = contextContainer.textContent || '';
  const match = containerText.match(salaryRegex);
  
  return match ? match[0] : null;
}

// Extract email addresses from the page (company emails only)
function extractEmails(contextContainer = document.body) {
  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
  const containerText = contextContainer.textContent || '';
  
  // Find emails in text content
  const textEmails = containerText.match(emailRegex) || [];
  
  // Find emails in mailto links within context
  const mailtoLinks = Array.from(contextContainer.querySelectorAll('a[href^="mailto:"]'));
  const mailtoEmails = mailtoLinks.map(link => {
    const href = link.getAttribute('href');
    return href.replace('mailto:', '').split('?')[0];
  });
  
  // Combine and deduplicate
  const allEmails = [...new Set([...textEmails, ...mailtoEmails])];
  
  // Common non-company email domains to exclude
  const personalDomains = [
    'gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com',
    'icloud.com', 'aol.com', 'live.com', 'msn.com',
    'mail.com', 'protonmail.com', 'zoho.com', 'yandex.com',
    'example.com', 'test.com', 'placeholder'
  ];
  
  // Filter to only company emails
  const companyEmails = allEmails.filter(email => {
    const lowerEmail = email.toLowerCase();
    const domain = lowerEmail.split('@')[1] || '';
    
    // Exclude personal email providers and common noise
    const isPersonalDomain = personalDomains.some(pd => domain.includes(pd));
    const isValidLength = email.length < 100;
    const hasValidDomain = domain.includes('.') && domain.length > 3;
    
    return !isPersonalDomain && isValidLength && hasValidDomain;
  });
  
  console.log('📧 Found emails:', allEmails.length, '| Company emails:', companyEmails.length);
  return companyEmails;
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
