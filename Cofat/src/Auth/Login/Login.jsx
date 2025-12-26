import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaXmark, FaEye, FaEyeSlash } from 'react-icons/fa6';
import { useLanguage } from '../../contexts/LanguageContext';
import './Login.css';

const Login = ({ onClose, onSwitchToSignup }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const { language, translations } = useLanguage();
  const t = translations[language] || translations['en'];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login submitted:', formData);
    // Add your login logic here
    onClose();
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="cofat-auth-modal-overlay"
      onClick={handleOverlayClick}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", damping: 25 }}
        className="cofat-login-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cofat-auth-modal-header">
          <h2>{t.login || 'Login'}</h2>
          <button 
            className="cofat-auth-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <FaXmark />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="cofat-login-form">
          <div className="cofat-form-group">
            <label htmlFor="login-email">{t.email || 'Email'}</label>
            <input
              type="email"
              id="login-email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              autoComplete="email"
            />
          </div>

          <div className="cofat-form-group">
            <label htmlFor="login-password">{t.password || 'Password'}</label>
            <div className="cofat-password-input">
              <input
                type={showPassword ? "text" : "password"}
                id="login-password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                className="cofat-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <div className="cofat-form-options">
            <label className="cofat-remember-me">
              <input type="checkbox" />
              <span>{t.rememberMe || 'Remember me'}</span>
            </label>
            <button type="button" className="cofat-forgot-password">
              {t.forgotPassword || 'Forgot password?'}
            </button>
          </div>

          <motion.button
            type="submit"
            className="cofat-auth-submit-button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={!formData.email || !formData.password}
          >
            {t.login || 'Login'}
          </motion.button>


          <div className="cofat-auth-switch">
            <span>{t.noAccount || "Don't have an account?"}</span>
            <button
              type="button"
              className="cofat-auth-switch-button"
              onClick={onSwitchToSignup}
            >
              {t.signup || 'Sign Up'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default Login;