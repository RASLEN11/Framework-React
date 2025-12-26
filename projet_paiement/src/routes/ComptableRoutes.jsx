// ComptableRoutes.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import Dashboard from '../Dashboard/comptable/Pages/Dashboard';
import Settings from '../Dashboard/comptable/Pages/Settings';
import './Styles/ComptableRoutes.css';

const ComptableRoutes = ({ 
  activePage, 
  isDarkTheme, 
  toggleTheme, 
  toggleSidebar, 
  isSidebarCollapsed,
  isMobile,
  isSidebarOpen,
  closeSidebar
}) => {
  const { user } = useUser();

  // Redirect if not authenticated or not comptable
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "comptable") {
    return <Navigate to="/" replace />;
  }

  const renderActivePage = () => {
    const pageProps = {
      isDarkTheme,
      toggleTheme,
      toggleSidebar,
      isSidebarCollapsed
    };

    const pages = {
      dashboard: <Dashboard {...pageProps} />,
      settings: <Settings {...pageProps} />
    };

    return pages[activePage] || <Dashboard {...pageProps} />;
  };

  // Handle mobile backdrop click
  const handleBackdropClick = () => {
    if (isMobile && isSidebarOpen && closeSidebar) {
      closeSidebar();
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobile && isSidebarOpen && (
        <div 
          className={`comptable-sidebar-backdrop ${isSidebarOpen ? 'mobile-open' : ''}`}
          onClick={handleBackdropClick}
        />
      )}
      
      <div 
        className={`comptable-main-content ${isSidebarCollapsed ? 'sidebar-collapsed' : ''} ${
          isMobile && isSidebarOpen ? 'content-shifted' : ''
        }`}
      >
        {renderActivePage()}
      </div>
    </>
  );
};

// Default props for better development experience
ComptableRoutes.defaultProps = {
  activePage: 'dashboard',
  isDarkTheme: false,
  isSidebarCollapsed: false,
  isMobile: false,
  isSidebarOpen: false
};

export default ComptableRoutes;