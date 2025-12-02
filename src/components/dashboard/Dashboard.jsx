// src/components/dashboard/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import Header from './Header';
import Sidebar from './Sidebar';
import StatsOverview from './StatsOverview';
import TrainSchedule from './TrainSchedule';
import EmployeeManagement from './EmployeeManagement';
import Announcements from './Announcements';
import PassengerInfo from './PassengerInfo';
import MaintenanceStatus from './MaintenanceStatus';
import Settings from './Settings';
import EmergencyAlert from './EmergencyAlert';
import CreateReport from './CreateReport';
import DutyRoster from './DutyRoster';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [userData, setUserData] = useState({
    name: 'Rajesh Kumar',
    role: 'Station Master',
    station: 'Mumbai Central',
    employeeId: 'EMP789012'
  });

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <StatsOverview />;
      case 'schedule':
        return <TrainSchedule />;
      case 'employees':
        return <EmployeeManagement />;
      case 'announcements':
        return <Announcements />;
      case 'passengers':
        return <PassengerInfo />;
      case 'maintenance':
        return <MaintenanceStatus />;
      case 'settings':
        return <Settings />;
      case 'emergency':
        return <EmergencyAlert />;
      case 'create-report':
        return <CreateReport />;
      case 'duty-roster':
        return <DutyRoster />;
      default:
        return <StatsOverview />;
    }
  };

  return (
    <div className="dashboard-container">
      <Header userData={userData} />
      <div className="dashboard-main">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="dashboard-content">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;