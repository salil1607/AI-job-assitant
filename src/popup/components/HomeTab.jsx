import React from 'react';
import { createMailtoLink, openGmailCompose } from '../utils/emailUtils';

const HomeTab = ({
  scannedData,
  emailDraft,
  coverLetter,
  isGenerating,
  isGeneratingCover,
  jobData,
  userProfile,
  onScanPage,
  onGenerateEmail,
  onCopyEmail,
  onDownloadEmail,
  onAutoFill,
  onGenerateCoverLetter,
  onCopyCoverLetter,
  onDownloadCoverLetter,
}) => {
  const handleOpenEmail = (email, useGmail = true) => {
    if (useGmail) {
      openGmailCompose(email, emailDraft);
    } else {
      window.open(createMailtoLink(email, emailDraft), '_blank');
    }
  };
  
  const isProfileComplete = userProfile?.name && userProfile?.email && userProfile?.phone;

  return (
    <div className="tab-content">
      <div className="feature-card">
        <h2>Quick Actions</h2>
        <button
          className="action-button primary"
          onClick={onScanPage}
          disabled={isGenerating}
        >
          📋 {isGenerating ? "Scanning..." : "Scan Current Page"}
        </button>
        <button 
          className="action-button"
          onClick={onAutoFill}
          disabled={!isProfileComplete}
          title={!isProfileComplete ? "Complete your profile in Settings first" : "Auto-fill application form with your details"}
        >
          ✨ Auto-fill Application
        </button>
        <button 
          className="action-button"
          onClick={onGenerateCoverLetter}
          disabled={!scannedData || isGeneratingCover}
          title={!scannedData ? "Scan a job posting first" : isGeneratingCover ? "Please wait..." : "Generate a detailed cover letter"}
        >
          {isGeneratingCover ? "⏳ Generating..." : "📝 Generate Cover Letter"}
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
          
          {scannedData.emails && scannedData.emails.length > 0 ? (
            <div style={{marginTop: '12px', display: 'flex', gap: '8px', flexDirection: 'column'}}>
              <button 
                className="action-button primary"
                onClick={() => onGenerateEmail(false)}
                disabled={isGenerating}
              >
                {isGenerating ? "✨ Generating..." : "✨ Generate with AI"}
              </button>
              <button 
                className="action-button"
                onClick={() => onGenerateEmail(true)}
                disabled={isGenerating}
              >
                📝 Use Template
              </button>
            </div>
          ) : (
            <div style={{marginTop: '12px', padding: '12px', background: '#fff3cd', borderRadius: '8px', border: '1px solid #ffc107'}}>
              <p style={{margin: 0, fontSize: '14px', color: '#856404'}}>
                ⚠️ No company email found. Email generation is disabled.
              </p>
            </div>
          )}
        </div>
      )}

      {emailDraft && (
        <div className="email-draft-card">
          <h3>✉️ Generated Email Draft</h3>
          <div className="email-content">
            <div className="email-text">{emailDraft}</div>
          </div>
          <div className="button-group">
            <button 
              className="action-button primary"
              onClick={() => onCopyEmail(emailDraft)}
            >
              📋 Copy Email
            </button>
            <button 
              className="action-button"
              onClick={onDownloadEmail}
            >
              💾 Download
            </button>
            {scannedData?.emails && scannedData.emails.length > 0 && (
              <>
                <button
                  className="action-button"
                  onClick={() => handleOpenEmail(scannedData.emails[0], true)}
                >
                  📧 Open in Gmail
                </button>
                <button
                  className="action-button"
                  onClick={() => handleOpenEmail(scannedData.emails[0], false)}
                >
                  ✉️ Open in Email Client
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {coverLetter && (
        <div className="email-draft-card">
          <h3>📄 Generated Cover Letter</h3>
          <div className="email-content">
            <div className="email-text">{coverLetter}</div>
          </div>
          <div className="button-group">
            <button 
              className="action-button primary"
              onClick={onCopyCoverLetter}
            >
              📋 Copy Cover Letter
            </button>
            <button 
              className="action-button"
              onClick={onDownloadCoverLetter}
            >
              💾 Download as .txt
            </button>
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
  );
};

export default HomeTab;
