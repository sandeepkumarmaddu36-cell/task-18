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
import WeatherUpdates from './WeatherUpdates';
import PassengerFeedback from './PassengerFeedback';
import Notifications from './Notifications';
import SystemLogs from './SystemLogs';
import UserProfile from './UserProfile';
import AnalyticsDashboard from './AnalyticsDashboard';
import Reports from './Reports';
import WorkOrders from './WorkOrders';
import LiveChat from './LiveChat';
import RealTimePassengerFlow from './RealTimePassengerFlow';
import RevenueAnalytics from './RevenueAnalytics';
import InventoryManagement from './InventoryManagement';
import SecurityMonitoring from './SecurityMonitoring';
import TicketSales from './TicketSales';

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
      case 'weather':
        return <WeatherUpdates />;
      case 'feedback':
        return <PassengerFeedback />;
      case 'notifications':
        return <Notifications />;
      case 'system-logs':
        return <SystemLogs />;
      case 'user-profile':
        return <UserProfile />;
      case 'analytics':
        return <AnalyticsDashboard />;
      case 'reports':
        return <Reports />;
      case 'work-orders':
        return <WorkOrders />;
      case 'live-chat':
        return <LiveChat />;
      case 'passenger-flow':
        return <RealTimePassengerFlow />;
      case 'revenue-analytics':
        return <RevenueAnalytics />;
      case 'inventory':
        return <InventoryManagement />;
      case 'security':
        return <SecurityMonitoring />;
      case 'ticket-sales':
        return <TicketSales />;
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
