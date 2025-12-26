// Sidebar.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../../context/UserContext';
import './Sidebar.css';

const Sidebar = ({ isDarkTheme, isCollapsed, toggleSidebar, activePage, setActivePage }) => {
  const [showUsersDropdown, setShowUsersDropdown] = useState(false);
  const { logout } = useUser();
  const navigate = useNavigate();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-tachometer-alt' },
    { id: 'sessions', label: 'Sessions', icon: 'fas fa-calendar-alt' },
    { id: 'payments', label: 'Payments', icon: 'fas fa-credit-card' },
  ];

  const userTypes = [
    { id: 'all-users', label: 'All Users', icon: 'fas fa-users' },
    { id: 'trainers', label: 'Trainers', icon: 'fas fa-chalkboard-teacher' },
    { id: 'coordinators', label: 'Coordinators', icon: 'fas fa-user-friends' },
    { id: 'accountants', label: 'Accountants', icon: 'fas fa-calculator' },
  ];

  const toggleUsersDropdown = () => setShowUsersDropdown(!showUsersDropdown);

  const handleUserTypeClick = (userTypeId) => {
    setActivePage(userTypeId);
    setShowUsersDropdown(false);
  };

  const handleLogout = () => {
    logout();          
    navigate('/login'); 
  };

  const handleSettingsClick = () => setActivePage('settings');

  // Check if any user page is active
  const isUserPageActive = userTypes.some((userType) => activePage === userType.id);

  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${isDarkTheme ? 'dark-theme' : 'light-theme'}`}>
      {/* Header */}
      <div className="sidebar-header">
        {!isCollapsed && (
          <div className="admin-info">
            <div className="admin-logo">
              <i className="fas fa-user-shield"></i>
            </div>
            <div className="admin-details">
              <h5 className="admin-name">Admin User</h5>
              <p className="admin-role">Administrator</p>
            </div>
          </div>
        )}
        <button
          className="sidebar-toggle"
          onClick={toggleSidebar}
          title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          <i className={`fas ${isCollapsed ? 'fa-chevron-right' : 'fa-chevron-left'}`}></i>
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`sidebar-item ${activePage === item.id ? 'active' : ''}`}
            onClick={() => setActivePage(item.id)}
            data-tooltip={item.label}
          >
            <i className={`${item.icon} icon`}></i>
            {!isCollapsed && <span className="label">{item.label}</span>}
          </button>
        ))}

        {/* Users Dropdown */}
        <div className={`users-dropdown-container ${showUsersDropdown ? 'open' : ''}`}>
          <button
            className={`sidebar-item dropdown-toggle ${isUserPageActive ? 'active' : ''}`}
            onClick={toggleUsersDropdown}
            data-tooltip="Users"
          >
            <i className="fas fa-users icon"></i>
            {!isCollapsed && (
              <>
                <span className="label">Users</span>
                <i className={`fas ${showUsersDropdown ? 'fa-chevron-up' : 'fa-chevron-down'} dropdown-arrow`}></i>
              </>
            )}
          </button>

          {!isCollapsed && showUsersDropdown && (
            <div className="users-dropdown">
              {userTypes.map((userType) => (
                <button
                  key={userType.id}
                  className={`dropdown-item ${activePage === userType.id ? 'active' : ''}`}
                  onClick={() => handleUserTypeClick(userType.id)}
                >
                  <i className={`${userType.icon} icon`}></i>
                  <span>{userType.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className={`footer-actions ${isCollapsed ? 'collapsed' : ''}`}>
          <button className="footer-btn" title="Notifications" data-tooltip="Notifications">
            <i className="fas fa-bell"></i>
            {!isCollapsed && <span className="btn-label">Notifications</span>}
            <span className="notification-badge">3</span>
          </button>

          <button
            className={`footer-btn ${activePage === 'settings' ? 'active' : ''}`}
            title="Settings"
            data-tooltip="Settings"
            onClick={handleSettingsClick}
          >
            <i className="fas fa-cog"></i>
            {!isCollapsed && <span className="btn-label">Settings</span>}
          </button>

          <button className="footer-btn logout-btn" title="Logout" data-tooltip="Logout" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i>
            {!isCollapsed && <span className="btn-label">Logout</span>}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;