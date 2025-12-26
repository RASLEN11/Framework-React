// CoordinateurRoutes.jsx
import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import Sidebar from '../Dashboard/Coordinateur/Pages/Sidebar';
import Dashboard from '../Dashboard/Coordinateur/Pages/Dashboard';
import Settings from '../Dashboard/Coordinateur/Pages/Settings';
import './Styles/CoordinateurRoutes.css';

const CoordinateurRoutes = ({ 
  activePage: initialActivePage, 
  isDarkTheme, 
  toggleTheme, 
  toggleSidebar: externalToggleSidebar,
  isSidebarCollapsed: externalSidebarCollapsed,
  isMobile,
  isSidebarOpen,
  closeSidebar: externalCloseSidebar
}) => {
  const { user } = useUser();
  const [activePage, setActivePage] = useState(initialActivePage || 'dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(externalSidebarCollapsed || false);

  // Update activePage when prop changes
  useEffect(() => {
    if (initialActivePage) {
      setActivePage(initialActivePage);
    }
  }, [initialActivePage]);

  // Update sidebar state when prop changes
  useEffect(() => {
    if (externalSidebarCollapsed !== undefined) {
      setIsSidebarCollapsed(externalSidebarCollapsed);
    }
  }, [externalSidebarCollapsed]);

  // Redirect if not authenticated or not coordinateur
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "coordinateur") {
    return <Navigate to="/" replace />;
  }

  // Handle sidebar toggle (internal state if no external control)
  const toggleSidebar = () => {
    if (externalToggleSidebar) {
      externalToggleSidebar();
    } else {
      setIsSidebarCollapsed(prev => !prev);
    }
  };

  // Handle sidebar close (internal state if no external control)
  const closeSidebar = () => {
    if (externalCloseSidebar) {
      externalCloseSidebar();
    } else if (isMobile) {
      setIsSidebarCollapsed(true);
    }
  };

  const renderActivePage = () => {
    const pageProps = {
      isDarkTheme,
      toggleTheme,
    };

    const pages = {
      dashboard: <Dashboard {...pageProps} />,
      settings: <Settings {...pageProps} />
    };

    return pages[activePage] || <Dashboard {...pageProps} />;
  };

  return (
    <div className={`coordinateur-app-layout ${isDarkTheme ? 'dark-theme' : ''}`}>
      <Sidebar 
        isDarkTheme={isDarkTheme}
        isCollapsed={isSidebarCollapsed}
        toggleSidebar={toggleSidebar}
        activePage={activePage}
        setActivePage={setActivePage}
        isMobile={isMobile}
        closeSidebar={closeSidebar}
      />
      
      <div 
        className={`coordinateur-main-content ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}
      >
        {renderActivePage()}
      </div>
    </div>
  );
};

// Default props for better development experience
CoordinateurRoutes.defaultProps = {
  activePage: 'dashboard',
  isDarkTheme: false,
  isSidebarCollapsed: false,
  isMobile: false,
  isSidebarOpen: false
};

export default CoordinateurRoutes;