import React from 'react';
import { useUser } from '../../../context/UserContext';
import { useNavigate } from 'react-router-dom';
import '../Styles/Sidebar.css';

const Sidebar = ({ isDarkTheme, isCollapsed, toggleSidebar, activePage, setActivePage }) => {

const { user } = useUser();
const { logout } = useUser();
const navigate = useNavigate();
const menuItems = [
{ id: 'dashboard', label: 'Dashboard', icon: 'fas fa-tachometer-alt' }
];

const handleSettingsClick = () => {
setActivePage('settings');
};

const handleLogout = () => {
    logout();          
    navigate('/login'); 
};

return (
<div className={`formateur-sidebar ${isCollapsed ? 'collapsed' : ''} ${isDarkTheme ? 'formateur-dark-theme' : 'formateur-light-theme'}`}>
{/* Header Section */} <div className="formateur-sidebar-header">
{!isCollapsed && ( <div className="formateur-admin-info"> <div className="formateur-admin-logo"> <i className="fas fa-chalkboard-teacher"></i> </div> <div className="formateur-admin-details"> <h5 className="formateur-admin-name">{user.name}</h5> <p className="formateur-admin-role">Instructor</p> </div> </div>
)}
<button
className="formateur-sidebar-toggle"
onClick={toggleSidebar}
title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
>
<i className={`fas ${isCollapsed ? 'fa-chevron-right' : 'fa-chevron-left'}`}></i> </button> </div>

  {/* Navigation Menu */}
  <nav className="formateur-sidebar-nav">
    {menuItems.map(item => (
      <button
        key={item.id}
        className={`formateur-sidebar-item ${activePage === item.id ? 'active' : ''}`}
        onClick={() => setActivePage(item.id)}
        data-tooltip={item.label}
      >
        <i className={`${item.icon} formateur-icon`}></i>
        {!isCollapsed && <span className="formateur-label">{item.label}</span>}
      </button>
    ))}
  </nav>

  {/* Footer Section - Always visible with vertical layout */}
  <div className="formateur-sidebar-footer">
    <div className={`formateur-footer-actions ${isCollapsed ? 'collapsed' : ''}`}>
      <button className="formateur-footer-btn" title="Notifications" data-tooltip="Notifications">
        <i className="fas fa-bell"></i>
        {!isCollapsed && <span className="formateur-btn-label">Notifications</span>}
        <span className="formateur-notification-badge">2</span>
      </button>
      <button 
        className={`formateur-footer-btn ${activePage === 'settings' ? 'active' : ''}`}
        title="Settings" 
        data-tooltip="Settings"
        onClick={handleSettingsClick}
      >
        <i className="fas fa-cog"></i>
        {!isCollapsed && <span className="formateur-btn-label">Settings</span>}
      </button>
      <button className="formateur-footer-btn formateur-logout-btn" title="Logout" data-tooltip="Logout" onClick={handleLogout}>
        <i className="fas fa-sign-out-alt"></i>
        {!isCollapsed && <span className="formateur-btn-label">Logout</span>}
      </button>
    </div>
  </div>
</div>

);
};

export default Sidebar;