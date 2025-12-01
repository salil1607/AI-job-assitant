/**
 * Parse email draft to extract subject and body
 */
export const parseEmailDraft = (emailDraft) => {
  if (!emailDraft) return { subject: '', body: '' };
  
  const lines = emailDraft.split('\n');
  let subject = '';
  let body = '';
  
  // Extract subject line
  if (lines[0].toLowerCase().startsWith('subject:')) {
    subject = lines[0].replace(/^subject:\s*/i, '').trim();
    // Remove subject line and any empty lines after it
    let startIndex = 1;
    while (startIndex < lines.length && lines[startIndex].trim() === '') {
      startIndex++;
    }
    body = lines.slice(startIndex).join('\n').trim();
  } else {
    body = emailDraft;
  }
  
  return { subject, body };
};

/**
 * Create a mailto URL with proper encoding
 */
export const createMailtoLink = (email, emailDraft) => {
  const { subject, body } = parseEmailDraft(emailDraft);
  
  const params = new URLSearchParams();
  if (subject) params.append('subject', subject);
  if (body) params.append('body', body);
  
  return `mailto:${email}?${params.toString()}`;
};

/**
 * Open Gmail compose window with pre-filled content
 */
export const openGmailCompose = (email, emailDraft) => {
  const { subject, body } = parseEmailDraft(emailDraft);
  
  // Gmail compose URL format
  // Use 'to', 'su' for subject, 'body' for body content
  const params = [];
  params.push(`view=cm`);
  params.push(`fs=1`);
  params.push(`to=${encodeURIComponent(email)}`);
  if (subject) params.push(`su=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  
  const gmailUrl = `https://mail.google.com/mail/?${params.join('&')}`;
  console.log('Opening Gmail with URL:', gmailUrl);
  window.open(gmailUrl, '_blank');
};
