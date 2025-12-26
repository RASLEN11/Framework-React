import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaXmark } from 'react-icons/fa6';
import { 
  faHome,
  faInfoCircle,
  faEnvelope,
  faChartBar,
  faUser,
  faUserPlus,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import Login from '../../Auth/Login/Login';
import Signup from '../../Auth/Signup/Signup';
import logoImageLight from '../../Images/LogoCofatLight.png';
import logoImageDark from '../../Images/LogoCofatDark.png';
import './Header.css';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const location = useLocation();
  const { theme } = useTheme();
  const { language, translations } = useLanguage();

  // Select logo based on theme
  const logoImage = theme === 'light' ? logoImageLight : logoImageDark;

  // Check screen size
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) setIsOpen(false);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when menu open or modals open
  useEffect(() => {
    document.body.style.overflow = (isOpen && isMobile) || showLogin || showSignup ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen, isMobile, showLogin, showSignup]);

  // Get current translations based on language
  const t = translations[language] || translations['en'];

  // Navigation links
  const navLinks = [
    { name: t.home, path: '/', icon: faHome },
    { name: t.about, path: '/about', icon: faInfoCircle },
    { name: t.stats, path: '/stats', icon: faChartBar },
    { name: t.contact, path: '/contact', icon: faEnvelope },
  ];

  // Open login modal
  const openLoginModal = () => {
    setShowLogin(true);
    setShowSignup(false);
  };

  // Open signup modal
  const openSignupModal = () => {
    setShowSignup(true);
    setShowLogin(false);
  };

  // Close all modals
  const closeAllModals = () => {
    setShowLogin(false);
    setShowSignup(false);
  };

  // Switch to signup from login
  const switchToSignup = () => {
    setShowLogin(false);
    setShowSignup(true);
  };

  // Switch to login from signup
  const switchToLogin = () => {
    setShowSignup(false);
    setShowLogin(true);
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`cofat-header ${theme === 'light' ? 'header-light' : 'header-dark'}`}
      >
        <div className="cofat-header-container">
          <div className="cofat-header-content">
            {/* Logo */}
            <div className="cofat-header-left">
              <Link to="/" className="cofat-header-logo-link" aria-label="Home">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  className="cofat-header-logo"
                >
                  <img 
                    src={logoImage}
                    alt="COFAT Logo"
                    className="cofat-header-logo-icon"
                    key={theme}
                  />
                  <div className="cofat-logo-text">
                    <span className="cofat-logo-main">COFAT</span>
                    <span className="cofat-logo-sub">KAIROUAN</span>
                    <span className="cofat-logo-tagline">Automotive Wiring Solutions</span>
                  </div>
                </motion.div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            {!isMobile && (
              <nav className="cofat-header-desktop-links" aria-label="Main navigation">
                {navLinks.map((link) => (
                  <motion.div
                    key={link.path}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="cofat-nav-link-wrapper"
                  >
                    <Link
                      to={link.path}
                      className={`cofat-header-link ${location.pathname === link.path ? 'cofat-header-link-active' : ''}`}
                      aria-current={location.pathname === link.path ? 'page' : undefined}
                    >
                      <FontAwesomeIcon icon={link.icon} className="cofat-nav-icon" />
                      <span>{link.name}</span>
                    </Link>
                  </motion.div>
                ))}
              </nav>
            )}

            {/* Actions */}
            <div className="cofat-header-right">
              {/* Login Button */}
              <motion.button
                className="cofat-login-button"
                aria-label={t.login || 'Login'}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                onClick={openLoginModal}
              >
                <FontAwesomeIcon icon={faUser} />
                {!isMobile && <span>{t.login || 'Login'}</span>}
              </motion.button>

              {/* Signup Button */}
              <motion.button
                className="cofat-signup-button"
                aria-label={t.signup || 'Sign Up'}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                onClick={openSignupModal}
              >
                <FontAwesomeIcon icon={faUserPlus} />
                {!isMobile && <span>{t.signup || 'Sign Up'}</span>}
              </motion.button>

              {isMobile && (
                <motion.button
                  onClick={() => setIsOpen(!isOpen)}
                  className="cofat-header-toggle"
                  aria-label={isOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={isOpen}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={isOpen ? 'close' : 'open'}
                      initial={{ rotate: 0, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {isOpen ? <FaXmark /> : <FaBars />}
                    </motion.div>
                  </AnimatePresence>
                </motion.button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && isMobile && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="cofat-header-mobile-menu"
            >
              <nav className="cofat-header-mobile-links" aria-label="Mobile navigation">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="cofat-mobile-nav-item"
                  >
                    <Link
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={`cofat-header-mobile-link ${location.pathname === link.path ? 'cofat-header-mobile-link-active' : ''}`}
                      aria-current={location.pathname === link.path ? 'page' : undefined}
                    >
                      <FontAwesomeIcon icon={link.icon} />
                      <span>{link.name}</span>
                    </Link>
                  </motion.div>
                ))}
                
                {/* Mobile Login Button */}
                <motion.div 
                  className="cofat-mobile-nav-item"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: navLinks.length * 0.05 + 0.05 }}
                >
                  <button
                    className="cofat-mobile-login-button"
                    onClick={() => {
                      setIsOpen(false);
                      openLoginModal();
                    }}
                  >
                    <FontAwesomeIcon icon={faUser} />
                    {t.login || 'Login'}
                  </button>
                </motion.div>

                {/* Mobile Signup Button */}
                <motion.div 
                  className="cofat-mobile-nav-item"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: navLinks.length * 0.05 + 0.1 }}
                >
                  <button
                    className="cofat-mobile-signup-button"
                    onClick={() => {
                      setIsOpen(false);
                      openSignupModal();
                    }}
                  >
                    <FontAwesomeIcon icon={faUserPlus} />
                    {t.signup || 'Sign Up'}
                  </button>
                </motion.div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Render Login Modal */}
      <AnimatePresence>
        {showLogin && (
          <Login onClose={closeAllModals} onSwitchToSignup={switchToSignup} />
        )}
      </AnimatePresence>

      {/* Render Signup Modal */}
      <AnimatePresence>
        {showSignup && (
          <Signup onClose={closeAllModals} onSwitchToLogin={switchToLogin} />
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;