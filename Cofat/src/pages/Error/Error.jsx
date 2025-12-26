import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faExclamationTriangle, 
  faHome, 
  faPhoneAlt,
  faSearch,
  faBook,
  faQuestionCircle,
  faInfoCircle,
  faChartBar,
  faUnlink,
  faHeadset
} from '@fortawesome/free-solid-svg-icons';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import './Error.css';

const Error = () => {
  const { theme } = useTheme();
  const { language, translations } = useLanguage();

  // Get current translations
  const t = translations[language] || translations['en'];

  const suggestions = [
    { path: '/', text: t.home, icon: faHome },
    { path: '/about', text: t.about, icon: faInfoCircle },
    { path: '/contact', text: t.contact, icon: faPhoneAlt },
    { path: '/stats', text: t.stats, icon: faChartBar },
  ];

  const floatingIcons = [
    { class: 'cofat-error-icon-1', icon: faSearch, text: t.searchProducts },
    { class: 'cofat-error-icon-2', icon: faBook, text: t.technicalGuide },
    { class: 'cofat-error-icon-3', icon: faQuestionCircle, text: t.support }
  ];

  return (
    <div className={`cofat-error-page ${theme === 'dark' ? 'dark-theme' : 'light-theme'}`}>
      <div className="cofat-error-container">
        <motion.div 
          className="cofat-error-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Error Badge */}
          <motion.div 
            className="cofat-error-badge"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: "spring" }}
          >
            <FontAwesomeIcon icon={faExclamationTriangle} />
            <span>{t.error404}</span>
          </motion.div>

          {/* Main Title */}
          <h1 className="cofat-error-title">
            {t.pageNotFound} <span className="cofat-error-highlight">{t.unconnected}</span>
          </h1>

          {/* Description */}
          <p className="cofat-error-description">
            {t.errorDescription}
          </p>

          {/* Error Code Display */}
          <motion.div 
            className="cofat-error-code-display"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="cofat-error-code-number">404</div>
            <div className="cofat-error-code-label">{t.connectionError}</div>
          </motion.div>

          {/* Suggestions */}
          <div className="cofat-error-suggestions">
            <h3 className="cofat-suggestions-title">{t.suggestion}</h3>
            <div className="cofat-suggestions-grid">
              {suggestions.map((suggestion, index) => (
                <motion.div
                  key={suggestion.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + (index * 0.05) }}
                >
                  <Link to={suggestion.path} className="cofat-suggestion-card">
                    <FontAwesomeIcon icon={suggestion.icon} className="cofat-suggestion-icon" />
                    <span className="cofat-suggestion-text">{suggestion.text}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="cofat-error-actions">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/" className="cofat-error-btn cofat-error-btn-primary">
                <FontAwesomeIcon icon={faHome} />
                {t.backToHomepage}
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/contact" className="cofat-error-btn cofat-error-btn-secondary">
                <FontAwesomeIcon icon={faHeadset} />
                {t.contactSupport}
              </Link>
            </motion.div>
          </div>

          {/* Visual Elements */}
          <div className="cofat-error-visual-elements">
            <motion.div 
              className="cofat-error-visual-main"
              animate={{ 
                rotate: [0, 10, -10, 10, 0],
                y: [0, -10, 10, -10, 0]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            >
              <FontAwesomeIcon icon={faUnlink} />
            </motion.div>
            
            {floatingIcons.map((item, index) => (
              <motion.div 
                key={index}
                className={`cofat-error-floating-icon ${item.class}`}
                animate={{ 
                  y: [0, -15 - (index * 5), 0],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{ 
                  duration: 3 + (index * 0.5),
                  repeat: Infinity,
                  delay: 0.5 + (index * 0.5)
                }}
              >
                <FontAwesomeIcon icon={item.icon} />
                <span>{item.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Error;