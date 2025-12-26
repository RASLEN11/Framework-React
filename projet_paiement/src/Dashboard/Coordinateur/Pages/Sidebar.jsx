import React from 'react'; 
import { useUser } from '../../../context/UserContext';
import { useNavigate } from 'react-router-dom';
import '../Styles/Sidebar.css';

const Sidebar = ({ isDarkTheme, isCollapsed, toggleSidebar, activePage, setActivePage, isMobile, closeSidebar }) => {
  
  const { user, logout } = useUser();
  const navigate = useNavigate();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-tachometer-alt' },
    { id: 'sessions', label: 'Sessions', icon: 'fas fa-calendar-alt' }
  ];

  const handleLogout = () => {
    logout();          
    navigate('/login'); 
  };

  const handleSettingsClick = () => {
    setActivePage('settings');
    if (isMobile && closeSidebar) {
      closeSidebar();
    }
  };

  const handleMenuItemClick = (pageId) => {
    setActivePage(pageId);
    if (isMobile && closeSidebar) {
      closeSidebar();
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobile && (
        <div 
          className={`coordinateur-sidebar-backdrop ${!isCollapsed ? 'mobile-open' : ''}`}
          onClick={closeSidebar}
        />
      )}
      
      <div className={`coordinateur-sidebar ${isCollapsed ? 'collapsed' : ''} ${isDarkTheme ? 'coordinateur-dark-theme' : 'coordinateur-light-theme'} ${isMobile && !isCollapsed ? 'mobile-open' : ''}`}>
        {/* Header Section */}
        <div className="coordinateur-sidebar-header">
          {!isCollapsed && (
            <div className="coordinateur-admin-info">
              <div className="coordinateur-admin-logo">
                <i className="fas fa-user-tie"></i>
              </div>
              <div className="coordinateur-admin-details">
                <h5 className="coordinateur-admin-name">{user?.name || "User"}</h5>
                <p className="coordinateur-admin-role">Coordinator</p>
              </div>
            </div>
          )}
          <button 
            className="coordinateur-sidebar-toggle"
            onClick={toggleSidebar}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <i className={`fas ${isCollapsed ? 'fa-chevron-right' : 'fa-chevron-left'}`}></i>
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="coordinateur-sidebar-nav">
          {menuItems.map(item => (
            <button
              key={item.id}
              className={`coordinateur-sidebar-item ${activePage === item.id ? 'active' : ''}`}
              onClick={() => handleMenuItemClick(item.id)}
              data-tooltip={item.label}
            >
              <i className={`${item.icon} coordinateur-icon`}></i>
              {!isCollapsed && <span className="coordinateur-label">{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Footer Section */}
        <div className="coordinateur-sidebar-footer">
          <div className={`coordinateur-footer-actions ${isCollapsed ? 'collapsed' : ''}`}>
            <button className="coordinateur-footer-btn" title="Notifications" data-tooltip="Notifications">
              <i className="fas fa-bell"></i>
              {!isCollapsed && <span className="coordinateur-btn-label">Notifications</span>}
              <span className="coordinateur-notification-badge">3</span>
            </button>

            <button 
              className={`coordinateur-footer-btn ${activePage === 'settings' ? 'active' : ''}`}
              title="Settings" 
              data-tooltip="Settings"
              onClick={handleSettingsClick}
            >
              <i className="fas fa-cog"></i>
              {!isCollapsed && <span className="coordinateur-btn-label">Settings</span>}
            </button>

            <button 
              className="coordinateur-footer-btn coordinateur-logout-btn"
              title="Logout"
              data-tooltip="Logout"
              onClick={handleLogout}
            >
              <i className="fas fa-sign-out-alt"></i>
              {!isCollapsed && <span className="coordinateur-btn-label">Logout</span>}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;