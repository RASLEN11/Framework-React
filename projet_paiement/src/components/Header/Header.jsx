import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './Header.css';

const Header = ({ isDarkTheme, toggleTheme, user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <header className={`header ${isDarkTheme ? 'dark-theme' : 'light-theme'}`}>
      <div className="header-container">

        {/* === Logo (clickable) === */}
        <div className="header-logo" onClick={handleLogoClick}>
          <i className="fas fa-credit-card logo-icon"></i>
          <span className="logo-text">Paiement</span>
        </div>

        {/* === Navigation === */}
        <nav className="header-nav">
          <div className="auth-buttons">
            {!user ? (
              <>
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `nav-btn login-btn ${isActive ? 'active' : ''}`
                  }
                >
                  <i className="fas fa-sign-in-alt"></i>
                  <span className="btn-text">SignIn</span>
                </NavLink>

                <NavLink
                  to="/signup"
                  className={({ isActive }) =>
                    `nav-btn signup-btn ${isActive ? 'active' : ''}`
                  }
                >
                  <i className="fas fa-user-plus"></i>
                  <span className="btn-text">SignUp</span>
                </NavLink>
              </>
            ) : (
              <button className="nav-btn logout-btn" onClick={onLogout}>
                <i className="fas fa-sign-out-alt"></i>
                <span className="btn-text">LogOut</span>
              </button>
            )}
          </div>

          {/* === Theme Toggle (icon only) === */}
          <button
            className="nav-btn theme-toggle-circle"
            onClick={toggleTheme}
            title={isDarkTheme ? 'Passer au mode clair' : 'Passer au mode sombre'}
          >
            <i className={`fas ${isDarkTheme ? 'fa-sun' : 'fa-moon'}`}></i>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
