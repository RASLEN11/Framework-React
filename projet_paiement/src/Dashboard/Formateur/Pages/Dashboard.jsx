import React, { useState } from 'react';
import { useUser } from '../../../context/UserContext';
import '../Styles/Dashboard.css';

const Dashboard = ({ isDarkTheme, toggleTheme }) => {
const [searchQuery, setSearchQuery] = useState('');
const { user } = useUser();
const unreadNotifications = 2;

// Static dashboard stats
const activeSessionsCount = 3;
const studentsCount = 25;
const teachingHours = 40;
const successRate = 85;

const dashboardBoxes = [
{
label: 'Active Sessions',
value: activeSessionsCount,
change: '+2',
icon: 'fas fa-play-circle',
description: 'Ongoing sessions',
color: 'primary'
},
{
label: 'Students',
value: studentsCount,
change: '+5',
icon: 'fas fa-user-graduate',
description: 'Registered students',
color: 'success'
},
{
label: 'Teaching Hours',
value: `${teachingHours}h`,
change: '+15h',
icon: 'fas fa-clock',
description: 'This month',
color: 'info'
},
{
label: 'Success Rate',
value: `${successRate}%`,
change: '+3%',
icon: 'fas fa-chart-line',
description: 'Average per session',
color: 'warning'
}
];

// Static upcoming sessions
const upcomingSessions = [
{
title: 'Advanced React Hooks',
status: 'active',
date: 'Today, 14:00',
duration: '2 hours',
students: 25,
type: 'Live'
},
{
title: 'Node.js Fundamentals',
status: 'upcoming',
date: 'Tomorrow, 10:00',
duration: '3 hours',
students: 30,
type: 'Practice'
},
{
title: 'Full Stack Project',
status: 'upcoming',
date: 'Dec 15, 09:00',
duration: '4 hours',
students: 20,
type: 'Workshop'
}
];

// Static recent activity
const recentActivities = [
{
icon: 'fas fa-video',
title: 'Live Session Started',
description: 'Advanced React Training - Group A',
time: '10 minutes ago'
},
{
icon: 'fas fa-file-upload',
title: 'Document Shared',
description: 'JavaScript practical exercises',
time: '1 hour ago'
},
{
icon: 'fas fa-comments',
title: 'Questions Answered',
description: '12 new questions handled',
time: '2 hours ago'
}
];

const handleSearch = (e) => {
e.preventDefault();
console.log('Searching for:', searchQuery);
};

return (
<div className={`formateur-dashboard-container ${isDarkTheme ? 'dark-theme' : 'light-theme'}`}> <div className="formateur-dashboard-content">
{/* Header */} <header className="formateur-dashboard-header"> <div className="formateur-header-content"> <div className="formateur-header-left"> <div className="formateur-welcome-section"> <h2 className="formateur-welcome-text">Hello,</h2> <h1 className="formateur-name">{user.name}</h1> </div> </div>

        <div className="formateur-header-center">
          <form onSubmit={handleSearch} className="formateur-search-form">
            <div className="formateur-search-input-group">
              <span className="formateur-search-icon">
                <i className="fas fa-search"></i>
              </span>
              <input
                type="text"
                className="formateur-search-input"
                placeholder="Search sessions, students, documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </form>
        </div>

        <div className="formateur-header-right">
          <div className="formateur-header-actions">
            <button className="formateur-icon-btn formateur-notification-btn">
              <i className="fas fa-bell"></i>
              {unreadNotifications > 0 && (
                <span className="formateur-notification-badge">{unreadNotifications}</span>
              )}
            </button>

            <button 
              className="formateur-icon-btn formateur-theme-toggle"
              onClick={toggleTheme}
              aria-label={isDarkTheme ? 'Enable light mode' : 'Enable dark mode'}
            >
              <i className={`fas ${isDarkTheme ? 'fa-sun' : 'fa-moon'}`}></i>
            </button>

            <div className="formateur-user-avatar">
              <span className="formateur-avatar-text">JD</span>
            </div>
          </div>
        </div>
      </div>
    </header>

    {/* Main Content */}
    <main className="formateur-dashboard-main">
      {/* Dashboard Stats */}
      <section className="formateur-stats-section">
        <div className="formateur-section-header">
          <h2 className="formateur-section-title">Instructor Dashboard</h2>
          <p className="formateur-section-subtitle">Overview of your teaching activities</p>
        </div>

        <div className="formateur-stats-grid">
          {dashboardBoxes.map((box, index) => (
            <div key={index} className="formateur-stat-card">
              <div className="formateur-stat-icon-container">
                <i className={`${box.icon} formateur-stat-icon`}></i>
              </div>
              <div className="formateur-stat-content">
                <h3 className="formateur-stat-value">{box.value}</h3>
                <h6 className="formateur-stat-label">{box.label}</h6>
                <p className="formateur-stat-description">{box.description}</p>
                <span className={`formateur-stat-change ${box.change.includes('+') ? 'positive' : 'negative'}`}>
                  {box.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Sessions */}
      <section className="formateur-sessions-section">
        <h2 className="formateur-section-title">Upcoming Sessions</h2>
        <br/>
        <div className="formateur-sessions-grid">
          {upcomingSessions.map((session, index) => (
            <div key={index} className="formateur-session-card">
              <div className="formateur-session-header">
                <h4 className="formateur-session-title">{session.title}</h4>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                <span className={`formateur-session-status ${session.status}`}>
                  {session.status === 'active' ? 'Ongoing' : 'Upcoming'}
                </span>
              </div>
              <div className="formateur-session-details">
                <div className="formateur-session-detail"><i className="fas fa-calendar"></i> {session.date}</div>
                <div className="formateur-session-detail"><i className="fas fa-clock"></i> {session.duration}</div>
                <div className="formateur-session-detail"><i className="fas fa-users"></i> {session.students} students</div>
                <div className="formateur-session-detail"><i className="fas fa-tag"></i> {session.type}</div>
              </div>
              <div className="formateur-session-actions">
                <button className="formateur-session-btn">{session.status === 'active' ? 'Join' : 'Prepare'}</button>
                <button className="formateur-session-btn outline">Details</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Activity */}
      <section className="formateur-activity-section">
        <h2 className="formateur-section-title">Recent Activity</h2>
        <br/>
        <div className="formateur-activity-card">
          {recentActivities.map((activity, index) => (
            <div key={index} className="formateur-activity-item">
              <div className="formateur-activity-content">
                <div className="formateur-activity-icon"><i className={activity.icon}></i></div>
                <div className="formateur-activity-details">
                  <h6 className="formateur-activity-title">{activity.title}</h6>
                  <p className="formateur-activity-description">{activity.description}</p>
                </div>
              </div>
              <span className="formateur-activity-time">{activity.time}</span>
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