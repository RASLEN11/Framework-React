import React from 'react';

const ThemeToggle = ({ isDarkTheme, toggleTheme }) => {
  return (
    <div className="theme-toggle-container">
      <button 
        className="theme-toggle-btn"
        onClick={toggleTheme}
      >
        <i className={`fas ${isDarkTheme ? 'fa-sun' : 'fa-moon'}`}></i>
        {isDarkTheme ? ' Light Mode' : ' Dark Mode'}
      </button>
    </div>
  );
};

export default ThemeToggle;