import React, { useState } from 'react';
import { useUser } from '../../../context/UserContext';
import '../Styles/Dashboard.css';

const Dashboard = ({ isDarkTheme, toggleTheme }) => {

  const [searchQuery, setSearchQuery] = useState('');
  const { user } = useUser();
  const unreadNotifications = 3;

  const formateursActifsCount = 12;
  const etudiantsInscritsCount = 58;
  const sessionsPlanifieesCount = 7;
  const tauxSatisfaction = '94%';

  const dashboardBoxes = [
    { 
      label: 'Active Instructors', 
      value: formateursActifsCount, 
      change: '+2', 
      icon: 'fas fa-users',
      description: 'Instructors currently active',
      color: 'primary'
    },
    { 
      label: 'Enrolled Students', 
      value: etudiantsInscritsCount, 
      change: '+15', 
      icon: 'fas fa-user-graduate',
      description: 'Total students',
      color: 'success'
    },
    { 
      label: 'Scheduled Sessions', 
      value: sessionsPlanifieesCount, 
      change: '+4', 
      icon: 'fas fa-calendar-alt',
      description: 'This month',
      color: 'info'
    },
    { 
      label: 'Satisfaction Rate', 
      value: tauxSatisfaction, 
      change: '+2%', 
      icon: 'fas fa-chart-pie',
      description: 'Overall average',
      color: 'warning'
    }
  ];

  // ----------------------------------------
  // STATIC UPCOMING SESSIONS
  // ----------------------------------------
  const upcomingSessions = [
    {
      title: 'Instructor Team Meeting',
      status: 'active',
      date: 'Today, 16:00',
      duration: '1 hour',
      participants: 8,
      type: 'Meeting'
    },
    {
      title: 'New Tools Training',
      status: 'upcoming',
      date: 'Tomorrow, 14:00',
      duration: '2 hours',
      participants: 12,
      type: 'Training'
    },
    {
      title: 'Quarterly Review',
      status: 'upcoming',
      date: 'Dec 20, 10:00',
      duration: '3 hours',
      participants: 15,
      type: 'Review'
    }
  ];

  // ----------------------------------------
  // STATIC ACTIVITY FEED
  // ----------------------------------------
  const recentActivities = [
    {
      icon: 'fas fa-user-plus',
      title: 'New Instructor',
      description: 'Marie Martin joined the team',
      time: '15 minutes ago'
    },
    {
      icon: 'fas fa-calendar-check',
      title: 'Session Scheduled',
      description: 'Advanced React Training - Group B',
      time: '2 hours ago'
    },
    {
      icon: 'fas fa-chart-bar',
      title: 'Monthly Report',
      description: 'Performance report generated',
      time: '4 hours ago'
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
  };

  return (
    <div className={`coordinateur-dashboard-container ${isDarkTheme ? 'dark-theme' : 'light-theme'}`}>
      <div className="coordinateur-dashboard-content">

        {/* HEADER */}
        <header className="coordinateur-dashboard-header">
          <div className="coordinateur-header-content">
            <div className="coordinateur-header-left">
              <div className="coordinateur-welcome-section">
                <h2 className="coordinateur-welcome-text">Hello,</h2>
                <h1 className="coordinateur-name">{user.name}</h1>
              </div>
            </div>

            <div className="coordinateur-header-center">
              <form onSubmit={handleSearch} className="coordinateur-search-form">
                <div className="coordinateur-search-input-group">
                  <span className="coordinateur-search-icon">
                    <i className="fas fa-search"></i>
                  </span>
                  <input
                    type="text"
                    className="coordinateur-search-input"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </form>
            </div>

            <div className="coordinateur-header-right">
              <div className="coordinateur-header-actions">
                <button className="coordinateur-icon-btn coordinateur-notification-btn">
                  <i className="fas fa-bell"></i>
                  {unreadNotifications > 0 && (
                    <span className="coordinateur-notification-badge">
                      {unreadNotifications}
                    </span>
                  )}
                </button>

                <button 
                  className="coordinateur-icon-btn coordinateur-theme-toggle"
                  onClick={toggleTheme}
                >
                  <i className={`fas ${isDarkTheme ? 'fa-sun' : 'fa-moon'}`}></i>
                </button>

                <div className="coordinateur-user-avatar">
                  <span className="coordinateur-avatar-text">SL</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="coordinateur-dashboard-main">

          {/* STATS */}
          <section className="coordinateur-stats-section">
            <div className="coordinateur-section-header">
              <div>
                <h2 className="coordinateur-section-title">Coordinator Dashboard</h2>
                <p className="coordinateur-section-subtitle">Overview of training management</p>
              </div>
            </div>
            
            <div className="coordinateur-stats-grid">
              {dashboardBoxes.map((box, index) => (
                <div key={index} className="coordinateur-stat-card">
                  <div className="coordinateur-stat-icon-container">
                    <i className={`${box.icon} coordinateur-stat-icon`}></i>
                  </div>
                  <div className="coordinateur-stat-content">
                    <h3 className="coordinateur-stat-value">{box.value}</h3>
                    <h6 className="coordinateur-stat-label">{box.label}</h6>
                    <p className="coordinateur-stat-description">{box.description}</p>
                    <span className="coordinateur-stat-change positive">
                      {box.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* UPCOMING SESSIONS */}
          <section className="coordinateur-sessions-section">
            <div className="coordinateur-section-header">
              <h2 className="coordinateur-section-title">Upcoming Activities</h2>
            </div>
            
            <div className="coordinateur-sessions-grid">
              {upcomingSessions.map((session, index) => (
                <div key={index} className="coordinateur-session-card">
                  
                  <div className="coordinateur-session-header">
                    <h4 className="coordinateur-session-title">{session.title}</h4>
                    <span className={`coordinateur-session-status ${session.status}`}>
                      {session.status === 'active' ? 'In Progress' : 'Upcoming'}
                    </span>
                  </div>

                  <div className="coordinateur-session-details">
                    <div className="coordinateur-session-detail">
                      <i className="fas fa-calendar"></i>
                      <span>{session.date}</span>
                    </div>
                    <div className="coordinateur-session-detail">
                      <i className="fas fa-clock"></i>
                      <span>{session.duration}</span>
                    </div>
                    <div className="coordinateur-session-detail">
                      <i className="fas fa-users"></i>
                      <span>{session.participants} participants</span>
                    </div>
                    <div className="coordinateur-session-detail">
                      <i className="fas fa-tag"></i>
                      <span>{session.type}</span>
                    </div>
                  </div>

                  <div className="coordinateur-session-actions">
                    <button className="coordinateur-session-btn">
                      {session.status === 'active' ? 'Join' : 'Details'}
                    </button>
                    <button className="coordinateur-session-btn outline">
                      Edit
                    </button>
                  </div>

                </div>
              ))}
            </div>
          </section>

          {/* ACTIVITY FEED */}
          <section className="coordinateur-activity-section">
            <div className="coordinateur-section-header">
              <h2 className="coordinateur-section-title">Recent Activity</h2>
            </div>
            
            <div className="coordinateur-activity-card">
              {recentActivities.map((activity, index) => (
                <div key={index} className="coordinateur-activity-item">
                  <div className="coordinateur-activity-content">
                    <div className="coordinateur-activity-icon">
                      <i className={activity.icon}></i>
                    </div>
                    <div className="coordinateur-activity-details">
                      <h6 className="coordinateur-activity-title">{activity.title}</h6>
                      <p className="coordinateur-activity-description">
                        {activity.description}
                      </p>
                    </div>
                  </div>
                  <span className="coordinateur-activity-time">{activity.time}</span>
                </div>
              ))}
            </div>
          </section>

        </main>
      </div>
    </div>
  );
};

export default Dashboard;