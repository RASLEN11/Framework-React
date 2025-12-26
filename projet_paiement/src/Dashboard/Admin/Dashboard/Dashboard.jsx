// Dashboard/Admin/Dashboard/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = ({ isDarkTheme, toggleTheme }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const unreadNotifications = 3;

  // DYNAMIC COUNTS
  const [formateursCount, setFormateursCount] = useState(0);
  const [coordinateursCount, setCoordinateursCount] = useState(0);
  const [comptablesCount, setComptablesCount] = useState(0);

  // ----------------------------------------
  // FETCH DASHBOARD INFO FROM BACKEND
  // ----------------------------------------
  const loadDashboardStats = async () => {
    try {
      const [formateursRes, coordinateursRes, comptablesRes] = await Promise.all([
        axios.get("http://localhost:5000/api/formateurs"),
        axios.get("http://localhost:5000/api/coordinateurs"),
        axios.get("http://localhost:5000/api/comptables"),
      ]);

      setFormateursCount(formateursRes.data.length);
      setCoordinateursCount(coordinateursRes.data.length);
      setComptablesCount(comptablesRes.data.length);

    } catch (error) {
      console.error("Dashboard stats error:", error);
    }
  };

  useEffect(() => {
    loadDashboardStats();
  }, []);

  // Search bar
  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery);
  };

  // Dynamic Dashboard Boxes
  const dashboardBoxes = [
    { 
      label: 'Sessions', 
      value: '24', 
      change: '+12%', 
      icon: 'fas fa-calendar-alt',
      description: 'Sessions actives',
      color: 'primary'
    },
    { 
      label: 'Formateurs', 
      value: formateursCount, 
      change: '+5%', 
      icon: 'fas fa-chalkboard-teacher',
      description: 'Formateurs disponibles',
      color: 'success'
    },
    { 
      label: 'Coordinateurs', 
      value: coordinateursCount, 
      change: '+2%', 
      icon: 'fas fa-user-friends',
      description: 'Coordinateurs actifs',
      color: 'info'
    },
    { 
      label: 'Comptables', 
      value: comptablesCount, 
      change: '+8%', 
      icon: 'fas fa-calculator',
      description: 'Comptables en ligne',
      color: 'warning'
    }
  ];

  // Activity section - static
  const recentActivities = [
    {
      icon: 'fas fa-calendar-plus',
      title: 'Nouvelle session créée',
      description: 'Formation React Avancé',
      time: 'Il y a 2 minutes'
    },
    {
      icon: 'fas fa-user-check',
      title: 'Formateur assigné',
      description: 'Marie Dupont à la session JavaScript',
      time: 'Il y a 15 minutes'
    },
    {
      icon: 'fas fa-file-invoice',
      title: 'Facture générée',
      description: 'Session DevOps - Réf: FAC-2024-001',
      time: 'Il y a 1 heure'
    }
  ];

  return (
    <div className={`dashboard-container ${isDarkTheme ? 'dark-theme' : 'light-theme'}`}>
      <div className="dashboard-content">

        {/* Header */}
        <header className="dashboard-header">
          <div className="header-content">

            <div className="header-left">
              <div className="welcome-section">
                <h2 className="welcome-text">Bienvenue,</h2>
                <h1 className="admin-name">Administrateur</h1>
              </div>
            </div>

            <div className="header-center">
              <form onSubmit={handleSearch} className="search-form">
                <div className="search-input-group">
                  <span className="search-icon">
                    <i className="fas fa-search"></i>
                  </span>
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Rechercher des sessions, formateurs, documents..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </form>
            </div>

            <div className="header-right">
              <div className="header-actions">

                <button className="icon-btn notification-btn">
                  <i className="fas fa-bell"></i>
                  {unreadNotifications > 0 && (
                    <span className="notification-badge">{unreadNotifications}</span>
                  )}
                </button>

                <button 
                  className="icon-btn theme-toggle"
                  onClick={toggleTheme}
                >
                  <i className={`fas ${isDarkTheme ? 'fa-sun' : 'fa-moon'}`}></i>
                </button>

                <div className="user-avatar">
                  <span className="avatar-text">A</span>
                </div>

              </div>
            </div>

          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="dashboard-main">

          {/* Stats Section */}
          <section className="stats-section">
            <div className="section-header">
              <div>
                <h2 className="section-title">Aperçu Général</h2>
                <p className="section-subtitle">Statistiques et métriques principales</p>
              </div>
            </div>

            <div className="stats-grid">
              {dashboardBoxes.map((box, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-icon-container">
                    <i className={`${box.icon} stat-icon`}></i>
                  </div>
                  <div className="stat-content">
                    <h3 className="stat-value">{box.value}</h3>
                    <h6 className="stat-label">{box.label}</h6>
                    <p className="stat-description">{box.description}</p>
                    <span className={`stat-change ${box.change.includes('+') ? 'positive' : 'negative'}`}>
                      {box.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Activity */}
          <section className="activity-section">
            <div className="section-header">
              <h2 className="section-title">Activité Récente</h2>
              <button className="view-all-btn">Voir Tout</button>
            </div>

            <div className="activity-card">
              <div className="activity-list">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="activity-item">
                    <div className="activity-content">
                      <div className="activity-icon">
                        <i className={activity.icon}></i>
                      </div>
                      <div className="activity-details">
                        <h6 className="activity-title">{activity.title}</h6>
                        <p className="activity-description">{activity.description}</p>
                      </div>
                    </div>
                    <span className="activity-time">{activity.time}</span>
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