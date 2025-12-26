import React from 'react'; 
import { useUser } from '../../../context/UserContext';
import { useNavigate } from 'react-router-dom';
import '../Styles/Sidebar.css';

const Sidebar = ({ 
  isDarkTheme, 
  isCollapsed, 
  toggleSidebar, 
  activePage, 
  setActivePage 
}) => {

  const { user, logout } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();          
    navigate('/login'); 
  };
  
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-chart-line' },
  ];

  const handleSettingsClick = () => {
    setActivePage('settings');
  };

  return (
    <div className={`comptable-sidebar ${isCollapsed ? 'collapsed' : ''} ${isDarkTheme ? 'comptable-dark-theme' : 'comptable-light-theme'}`}>
      
      {/* Header Section */}
      <div className="comptable-sidebar-header">
        {!isCollapsed && (
          <div className="comptable-admin-info">
            <div className="comptable-admin-logo">
              <i className="fas fa-calculator"></i>
            </div>
            <div className="comptable-admin-details">
              <h5 className="comptable-admin-name">{user?.name}</h5>
              <p className="comptable-admin-role">Accountant</p>
            </div>
          </div>
        )}
        <button 
          className="comptable-sidebar-toggle"
          onClick={toggleSidebar}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <i className={`fas ${isCollapsed ? 'fa-chevron-right' : 'fa-chevron-left'}`}></i>
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="comptable-sidebar-nav">
        {menuItems.map(item => (
          <button
            key={item.id}
            className={`comptable-sidebar-item ${activePage === item.id ? 'active' : ''}`}
            onClick={() => setActivePage(item.id)}
            data-tooltip={item.label}
          >
            <i className={`${item.icon} comptable-icon`}></i>
            {!isCollapsed && <span className="comptable-label">{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Footer Section */}
      <div className="comptable-sidebar-footer">
        <div className={`comptable-footer-actions ${isCollapsed ? 'collapsed' : ''}`}>

          <button className="comptable-footer-btn" title="Notifications" data-tooltip="Notifications">
            <i className="fas fa-bell"></i>
            {!isCollapsed && <span className="comptable-btn-label">Notifications</span>}
            <span className="comptable-notification-badge">3</span>
          </button>

          <button 
            className={`comptable-footer-btn ${activePage === 'settings' ? 'active' : ''}`}
            title="Settings"
            data-tooltip="Settings"
            onClick={handleSettingsClick}
          >
            <i className="fas fa-cog"></i>
            {!isCollapsed && <span className="comptable-btn-label">Settings</span>}
          </button>

          <button 
            className="comptable-footer-btn comptable-logout-btn" 
            title="Logout" 
            data-tooltip="Logout" 
            onClick={handleLogout}
          >
            <i className="fas fa-sign-out-alt"></i>
            {!isCollapsed && <span className="comptable-btn-label">Logout</span>}
          </button>

        </div>
      </div>
    </div>
  );
};

export default Sidebar;