import React from 'react';

const JobsTab = ({ jobData }) => {
  return (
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
  );
};

export default JobsTab;
