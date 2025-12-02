import React, { useState } from 'react';
import './CreateReport.css';

const CreateReport = () => {
  const [reportType, setReportType] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('low');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle report submission
    alert(`Report Submitted: ${reportType} - ${title}`);
    setReportType('');
    setTitle('');
    setDescription('');
    setPriority('low');
  };

  return (
    <div className="create-report">
      <h2>📝 Create Report</h2>
      <form onSubmit={handleSubmit} className="report-form">
        <div className="form-group">
          <label htmlFor="reportType">Report Type:</label>
          <select
            id="reportType"
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
            required
          >
            <option value="">Select Report Type</option>
            <option value="Incident Report">Incident Report</option>
            <option value="Maintenance Report">Maintenance Report</option>
            <option value="Passenger Complaint">Passenger Complaint</option>
            <option value="Staff Performance">Staff Performance</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter report title"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="priority">Priority:</label>
          <select
            id="priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Provide detailed description..."
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          Generate Report
        </button>
      </form>

      <div className="recent-reports">
        <h3>Recent Reports</h3>
        <ul>
          <li>Incident Report - Platform Accident, 11:00 AM</li>
          <li>Maintenance Report - Signal Failure, 9:30 AM</li>
        </ul>
      </div>
    </div>
  );
};

export default CreateReport;
