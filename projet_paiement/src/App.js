import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Login from './components/Auth/Login/Login';
import Signup from './components/Auth/Signup/Signup';
import Home from './components/pages/Home/Home';
import Error from './components/pages/Error/Error';

import AdminSidebar from './Dashboard/Admin/Sidebar/Sidebar';
import AdminRoutes from './routes/AdminRoutes';
import AdminRoute from './routes/AdminRoute';

import FormateurSidebar from './Dashboard/Formateur/Pages/Sidebar';
import FormateurRoutes from './routes/FormateurRoutes';
import FormateurRoute from './routes/FormateurRoute';

import CoordinateurSidebar from './Dashboard/Coordinateur/Pages/Sidebar';
import CoordinateurRoutes from './routes/CoordinateurRoutes';
import CoordinateurRoute from './routes/CoordinateurRoute';

import ComptableSidebar from './Dashboard/comptable/Pages/Sidebar';
import ComptableRoutes from './routes/ComptableRoutes';
import ComptableRoute from './routes/ComptableRoute';

import { UserProvider, useUser } from "./context/UserContext";
import ProtectedRoute from "./routes/ProtectedRoute";

import './styles/themes.css';

function AppLayout({ children, isDarkTheme }) {
  const { user, logout } = useUser();
  const location = useLocation();

  // Hide header/footer for dashboards
  const hideHeader = location.pathname.startsWith('/admin') ||
                     location.pathname.startsWith('/formateur') ||
                     location.pathname.startsWith('/coordinateur') ||
                     location.pathname.startsWith('/comptable'); 

  return (
    <>
      {!hideHeader && (
        <Header
          isDarkTheme={isDarkTheme}
          user={user}
          onLogout={logout}
        />
      )}
      {children}
      {!hideHeader && <Footer isDarkTheme={isDarkTheme} />}
    </>
  );
}

function App() {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");

  const toggleTheme = () => setIsDarkTheme(!isDarkTheme);
  const toggleSidebar = () => setIsSidebarCollapsed(!isSidebarCollapsed);

  return (
    <UserProvider>
      <Router>
        <div className={`app-container ${isDarkTheme ? 'dark-theme' : 'light-theme'}`}>
          <AppLayout isDarkTheme={isDarkTheme}>
            <main className="main-content">
              <Routes>
                {/* Default route */}
                <Route path="/" element={<Home isDarkTheme={isDarkTheme} />} />

                {/* Public Routes */}
                <Route path="/login" element={<Login isDarkTheme={isDarkTheme} />} />
                <Route path="/signup" element={<Signup isDarkTheme={isDarkTheme} />} />

                {/* User Protected Route */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <h1>User Dashboard</h1>
                    </ProtectedRoute>
                  }
                />

                {/* Admin Protected Routes */}
                <Route
                  path="/admin/*"
                  element={
                    <AdminRoute>
                      <div className="d-flex admin-layout">
                        <AdminSidebar
                          isDarkTheme={isDarkTheme}
                          isCollapsed={isSidebarCollapsed}
                          toggleSidebar={toggleSidebar}
                          activePage={activePage}
                          setActivePage={setActivePage}
                        />
                        <AdminRoutes
                          activePage={activePage}
                          isDarkTheme={isDarkTheme}
                          toggleTheme={toggleTheme}
                          toggleSidebar={toggleSidebar}
                          isSidebarCollapsed={isSidebarCollapsed}
                        />
                      </div>
                    </AdminRoute>
                  }
                />

                {/* Formateur Protected Routes */}
                <Route
                  path="/formateur/*"
                  element={
                    <FormateurRoute>
                      <div className="d-flex formateur-layout">
                        <FormateurSidebar
                          isDarkTheme={isDarkTheme}
                          isCollapsed={isSidebarCollapsed}
                          toggleSidebar={toggleSidebar}
                          activePage={activePage}
                          setActivePage={setActivePage}
                        />
                        <FormateurRoutes
                          activePage={activePage}
                          isDarkTheme={isDarkTheme}
                          toggleTheme={toggleTheme}
                          toggleSidebar={toggleSidebar}
                          isSidebarCollapsed={isSidebarCollapsed}
                        />
                      </div>
                    </FormateurRoute>
                  }
                />

                {/* Coordinateur Protected Routes */}
                <Route
                  path="/coordinateur/*"
                  element={
                    <CoordinateurRoute>
                      <div className="d-flex coordinateur-layout">
                        <CoordinateurSidebar
                          isDarkTheme={isDarkTheme}
                          isCollapsed={isSidebarCollapsed}
                          toggleSidebar={toggleSidebar}
                          activePage={activePage}
                          setActivePage={setActivePage}
                        />
                        <CoordinateurRoutes
                          activePage={activePage}
                          isDarkTheme={isDarkTheme}
                          toggleTheme={toggleTheme}
                          toggleSidebar={toggleSidebar}
                          isSidebarCollapsed={isSidebarCollapsed}
                        />
                      </div>
                    </CoordinateurRoute>
                  }
                />

                {/* Comptable Protected Routes */}
                <Route
                  path="/comptable/*"
                  element={
                    <ComptableRoute>
                      <div className="d-flex comptable-layout">
                        <ComptableSidebar
                          isDarkTheme={isDarkTheme}
                          isCollapsed={isSidebarCollapsed}
                          toggleSidebar={toggleSidebar}
                          activePage={activePage}
                          setActivePage={setActivePage}
                        />
                        <ComptableRoutes
                          activePage={activePage}
                          isDarkTheme={isDarkTheme}
                          toggleTheme={toggleTheme}
                          toggleSidebar={toggleSidebar}
                          isSidebarCollapsed={isSidebarCollapsed}
                        />
                      </div>
                    </ComptableRoute>
                  }
                />

                {/* Catch-all Error Page */}
                <Route path="*" element={<Error />} />

              </Routes>
            </main>
          </AppLayout>
        </div>
      </Router>
    </UserProvider>
  );
}

export default App;