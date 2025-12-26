import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faMoon, 
  faSun, 
  faArrowUp,
  faGlobe
} from '@fortawesome/free-solid-svg-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import './ToggleButtons.css';

const ToggleButtons = () => {
  const { toggleTheme, isDark } = useTheme();
  const { language, toggleLanguage } = useLanguage();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const maxHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      setShowBackToTop(scrolled > 300);
      setScrollProgress(maxHeight > 0 ? (scrolled / maxHeight) * 100 : 0);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ 
      top: 0, 
      behavior: 'smooth' 
    });
  };

  // Get theme icon based on current theme
  const getThemeIcon = () => {
    return isDark ? faSun : faMoon;
  };

  // Get theme label
  const getThemeLabel = () => {
    return isDark ? 'Switch to light mode' : 'Switch to dark mode';
  };

  // Get language label
  const getLanguageLabel = () => {
    return language === 'en' ? 'Switch to French' : 'Switch to English';
  };

  const toggleButtons = [
    {
      id: 'language-toggle',
      key: 'language',
      action: toggleLanguage,
      label: getLanguageLabel(),
      icon: faGlobe,
      content: <span className="cofat-toggle-text">{language === 'en' ? 'FR' : 'EN'}</span>,
      delay: 0.1,
      tooltip: getLanguageLabel()
    },
    {
      id: 'theme-toggle',
      key: 'theme',
      action: toggleTheme,
      label: getThemeLabel(),
      icon: getThemeIcon(),
      content: null,
      delay: 0.2,
      tooltip: getThemeLabel()
    }
  ];

  return (
    <>
      {/* Scroll Progress Bar */}
      {scrollProgress > 0 && (
        <div 
          className="cofat-scroll-progress"
          style={{ 
            transform: `scaleX(${scrollProgress / 100})`,
            backgroundColor: `var(--primary-color)`
          }}
          role="progressbar"
          aria-valuenow={Math.round(scrollProgress)}
          aria-valuemin="0"
          aria-valuemax="100"
        />
      )}

      {/* Theme and Language Toggles */}
      <div 
        className="cofat-toggle-container"
        aria-label="Quick settings"
        role="group"
      >
        {toggleButtons.map((button) => (
          <motion.button
            key={button.key}
            id={button.id}
            onClick={button.action}
            aria-label={button.label}
            className={`cofat-toggle-button cofat-${button.key}-toggle`}
            data-tooltip={button.tooltip}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ 
              delay: button.delay, 
              type: "spring", 
              stiffness: 400, 
              damping: 15 
            }}
            whileHover={{ 
              scale: 1.1,
              backgroundColor: 'var(--bg-secondary)'
            }}
            whileTap={{ scale: 0.95 }}
            exit={{ scale: 0, opacity: 0 }}
          >
            <FontAwesomeIcon 
              icon={button.icon} 
              className="cofat-toggle-icon"
              aria-hidden="true"
            />
            {button.content}
          </motion.button>
        ))}
      </div>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="cofat-back-to-top-button"
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            whileHover={{ 
              scale: 1.1, 
              y: -5,
              backgroundColor: 'var(--bg-secondary)'
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ 
              type: "spring", 
              stiffness: 400, 
              damping: 15 
            }}
          >
            <FontAwesomeIcon 
              icon={faArrowUp} 
              className="cofat-back-to-top-icon"
              aria-hidden="true"
            />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

export default ToggleButtons;