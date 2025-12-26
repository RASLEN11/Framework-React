// ComptableDashboard.jsx
import React, { useState } from 'react';
import { useUser } from '../../../context/UserContext';
import '../Styles/Dashboard.css';

const Dashboard = ({ isDarkTheme, toggleTheme }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const { user } = useUser();
  const unreadNotifications = 3;

  // DUMMY DATA (no backend)
  const transactionsCount = 156;
  const revenueAmount = 12500;
  const pendingInvoices = 8;
  const monthlyExpenses = 3245;

  const dashboardBoxes = [
    { 
      label: 'Monthly Transactions', 
      value: transactionsCount.toLocaleString(), 
      change: '+156', 
      icon: 'fas fa-exchange-alt',
      description: 'Processed transactions',
      color: 'primary'
    },
    { 
      label: 'Revenue', 
      value: `€${revenueAmount.toLocaleString()}`, 
      change: '+12.5%', 
      icon: 'fas fa-euro-sign',
      description: 'This quarter',
      color: 'success'
    },
    { 
      label: 'Pending Invoices', 
      value: pendingInvoices, 
      change: '-5', 
      icon: 'fas fa-file-invoice',
      description: 'Awaiting payment',
      color: 'warning'
    },
    { 
      label: 'Monthly Expenses', 
      value: `€${monthlyExpenses.toLocaleString()}`, 
      change: '+3.2%', 
      icon: 'fas fa-chart-pie',
      description: 'Current month',
      color: 'info'
    }
  ];

  const recentActivities = [
    {
      icon: 'fas fa-file-invoice-dollar',
      title: 'Invoice Approved',
      description: 'Invoice #INV-2024-0456 - Client ABC Corp',
      time: '15 minutes ago'
    },
    {
      icon: 'fas fa-balance-scale',
      title: 'Bank Reconciliation',
      description: 'Main Account - December 2024',
      time: '2 hours ago'
    },
    {
      icon: 'fas fa-receipt',
      title: 'Expense Recorded',
      description: 'Office supplies purchase - €1,245.00',
      time: '4 hours ago'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Financial Report',
      description: 'Quarterly report generated',
      time: 'Today, 09:00'
    }
  ];

  const financialReports = [
    {
      title: 'Balance Sheet',
      status: 'completed',
      period: 'Q4 2024',
      deadline: 'Jan 15, 2025',
      progress: 100,
      type: 'Quarterly'
    },
    {
      title: 'Income Statement',
      status: 'in-progress',
      period: 'December 2024',
      deadline: 'Jan 10, 2025',
      progress: 75,
      type: 'Monthly'
    },
    {
      title: 'VAT Declaration',
      status: 'upcoming',
      period: 'December 2024',
      deadline: 'Jan 20, 2025',
      progress: 0,
      type: 'Monthly'
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
  };

  return (
    <div className={`comptable-dashboard-container ${isDarkTheme ? 'dark-theme' : 'light-theme'}`}>
      <div className="comptable-dashboard-content">
        {/* Header */}
        <header className="comptable-dashboard-header">
          <div className="comptable-header-content">
            <div className="comptable-header-left">
              <div className="comptable-welcome-section">
                <h2 className="comptable-welcome-text">Hello,</h2>
                <h1 className="comptable-name">{user.name}</h1>
              </div>
            </div>

            <div className="comptable-header-center">
              <form onSubmit={handleSearch} className="comptable-search-form">
                <div className="comptable-search-input-group">
                  <span className="comptable-search-icon">
                    <i className="fas fa-search"></i>
                  </span>
                  <input
                    type="text"
                    className="comptable-search-input"
                    placeholder="Search transactions, invoices, clients..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </form>
            </div>

            <div className="comptable-header-right">
              <div className="comptable-header-actions">
                <button className="comptable-icon-btn comptable-notification-btn">
                  <i className="fas fa-bell"></i>
                  {unreadNotifications > 0 && (
                    <span className="comptable-notification-badge">
                      {unreadNotifications}
                    </span>
                  )}
                </button>

                <button 
                  className="comptable-icon-btn comptable-theme-toggle"
                  onClick={toggleTheme}
                  aria-label={isDarkTheme ? 'Enable Light Mode' : 'Enable Dark Mode'}
                >
                  <i className={`fas ${isDarkTheme ? 'fa-sun' : 'fa-moon'}`}></i>
                </button>

                <div className="comptable-user-avatar">
                  <span className="comptable-avatar-text">ML</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="comptable-dashboard-main">
          {/* Dashboard Stats */}
          <section className="comptable-stats-section">
            <div className="comptable-section-header">
              <div>
                <h2 className="comptable-section-title">Accounting Dashboard</h2>
                <p className="comptable-section-subtitle">Overview of your financial activity</p>
              </div>
              <div className="comptable-period-selector">
                <select className="comptable-period-select">
                  <option>December 2024</option>
                  <option>November 2024</option>
                  <option>October 2024</option>
                </select>
                <button className="comptable-refresh-btn" title="Refresh Data">
                  <i className="fas fa-sync-alt"></i>
                </button>
              </div>
            </div>
            
            <div className="comptable-stats-grid">
              {dashboardBoxes.map((box, index) => (
                <div key={index} className="comptable-stat-card">
                  <div className="comptable-stat-icon-container">
                    <i className={`${box.icon} comptable-stat-icon`}></i>
                  </div>
                  <div className="comptable-stat-content">
                    <h3 className="comptable-stat-value">{box.value}</h3>
                    <h6 className="comptable-stat-label">{box.label}</h6>
                    <p className="comptable-stat-description">{box.description}</p>
                    <span className={`comptable-stat-change ${box.change.includes('+') ? 'positive' : box.change.includes('-') ? 'negative' : 'neutral'}`}>
                      {box.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Financial Reports */}
          <section className="comptable-reports-section">
            <div className="comptable-section-header">
              <h2 className="comptable-section-title">Financial Reports</h2>
              <button className="comptable-view-all-btn">View All Reports</button>
            </div>
            
            <div className="comptable-reports-grid">
              {financialReports.map((report, index) => (
                <div key={index} className="comptable-report-card">
                  <div className="comptable-report-header">
                    <h4 className="comptable-report-title">{report.title}</h4>
                    <span className={`comptable-report-status ${report.status}`}>
                      {report.status === 'completed' ? 'Completed' : 
                       report.status === 'in-progress' ? 'In Progress' : 'Upcoming'}
                    </span>
                  </div>
                  
                  <div className="comptable-report-details">
                    <div className="comptable-report-detail">
                      <i className="fas fa-calendar"></i>
                      <span>Period: {report.period}</span>
                    </div>
                    <div className="comptable-report-detail">
                      <i className="fas fa-clock"></i>
                      <span>Deadline: {report.deadline}</span>
                    </div>
                    <div className="comptable-report-detail">
                      <i className="fas fa-tag"></i>
                      <span>{report.type}</span>
                    </div>
                  </div>

                  {report.status === 'in-progress' && (
                    <div className="comptable-progress-section">
                      <div className="comptable-progress-bar">
                        <div 
                          className="comptable-progress-fill"
                          style={{ width: `${report.progress}%` }}
                        ></div>
                      </div>
                      <span className="comptable-progress-text">{report.progress}%</span>
                    </div>
                  )}
                  
                  <div className="comptable-report-actions">
                    <button className="comptable-report-btn primary">
                      {report.status === 'completed' ? 'Download' : 
                       report.status === 'in-progress' ? 'Continue' : 'Start'}
                    </button>
                    <button className="comptable-report-btn outline">
                      Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Activity */}
          <section className="comptable-activity-section">
            <div className="comptable-section-header">
              <h2 className="comptable-section-title">Recent Activity</h2>
              <button className="comptable-view-all-btn">View All</button>
            </div>
            
            <div className="comptable-activity-card">
              <div className="comptable-activity-list">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="comptable-activity-item">
                    <div className="comptable-activity-content">
                      <div className="comptable-activity-icon">
                        <i className={activity.icon}></i>
                      </div>
                      <div className="comptable-activity-details">
                        <h6 className="comptable-activity-title">{activity.title}</h6>
                        <p className="comptable-activity-description">{activity.description}</p>
                      </div>
                    </div>
                    <span className="comptable-activity-time">{activity.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;