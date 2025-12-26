// AdminRoutes.jsx
import React from 'react';
import Dashboard from '../Dashboard/Admin/Dashboard/Dashboard';
import Session from '../Dashboard/Admin/Session/Session';
import Settings from '../Dashboard/Admin/Settings/Settings';
import UsersList from '../Dashboard/Admin/AllUsers/Users/UsersPage';
import FormateursList from '../Dashboard/Admin/AllUsers/Instructor/Formateurs';
import CoordinateursList from '../Dashboard/Admin/AllUsers/Coordinators/Coordinateurs';
import ComptablesList from '../Dashboard/Admin/AllUsers/Accountants/Comptables';

import './Styles/AdminRoutes.css';

const AdminRoutes = ({ 
  activePage, 
  isDarkTheme, 
  toggleTheme, 
  toggleSidebar, 
  isSidebarCollapsed 
}) => {

  const renderActivePage = () => {
    switch (activePage) {
      case 'dashboard':
        return (
          <Dashboard 
            isDarkTheme={isDarkTheme}
            toggleTheme={toggleTheme}
            toggleSidebar={toggleSidebar}
            isSidebarCollapsed={isSidebarCollapsed}
          />
        );
      case 'sessions':
        return <Session isDarkTheme={isDarkTheme} />;
      case 'settings':
        return <Settings isDarkTheme={isDarkTheme} toggleTheme={toggleTheme} />;
      case 'all-users':
        return <UsersList isDarkTheme={isDarkTheme} />;
      case 'trainers':
        return <FormateursList isDarkTheme={isDarkTheme} />;
      case 'coordinators':
        return <CoordinateursList isDarkTheme={isDarkTheme} />;
      case 'accountants':
        return <ComptablesList isDarkTheme={isDarkTheme} />;
      default:
        return (
          <Dashboard 
            isDarkTheme={isDarkTheme}
            toggleTheme={toggleTheme}
            toggleSidebar={toggleSidebar}
            isSidebarCollapsed={isSidebarCollapsed}
          />
        );
    }
  };

  return (
    <div className={`main-content ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      {renderActivePage()}
    </div>
  );
};

export default AdminRoutes;