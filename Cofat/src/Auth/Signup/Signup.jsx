import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaXmark, FaEye, FaEyeSlash } from 'react-icons/fa6';
import { useLanguage } from '../../contexts/LanguageContext';
import './Signup.css';

const Signup = ({ onClose, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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
    
    // Validate password match
    if (formData.password !== formData.confirmPassword) {
      alert(t.passwordsDontMatch || 'Passwords do not match!');
      return;
    }
    
    console.log('Signup submitted:', formData);
    // Add your signup logic here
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
        className="cofat-signup-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cofat-auth-modal-header">
          <h2>{t.signup || 'Create Account'}</h2>
          <button 
            className="cofat-auth-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <FaXmark />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="cofat-signup-form">
          {/* Row 1: First Name and Last Name */}
          <div className="cofat-form-row">
            <div className="cofat-form-group half">
              <label htmlFor="signup-firstname">{t.firstName || 'First Name'}</label>
              <input
                type="text"
                id="signup-firstname"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First name"
                required
                autoComplete="given-name"
              />
            </div>
            
            <div className="cofat-form-group half">
              <label htmlFor="signup-email">{t.email || 'Email'}</label>
              <input
                type="email"
                id="signup-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                autoComplete="email"
              />
            </div>
          </div>

          {/* Row 3: Password */}
          <div className="cofat-form-row">
            <div className="cofat-form-group half">
              <label htmlFor="signup-password">{t.password || 'Password'}</label>
              <div className="cofat-password-input">
                <input
                  type={showPassword ? "text" : "password"}
                  id="signup-password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  required
                  autoComplete="new-password"
                  minLength="6"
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

            {/* Row 3: Confirm Password (second column) */}
            <div className="cofat-form-group half">
              <label htmlFor="confirm-password">{t.confirmPassword || 'Confirm Password'}</label>
              <div className="cofat-password-input">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirm-password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  required
                  autoComplete="new-password"
                  minLength="6"
                />
                <button
                  type="button"
                  className="cofat-password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>
          </div>

          <div className="cofat-password-hints">
            <span className="cofat-password-hint">
              {t.passwordHint || 'Must be at least 6 characters'}
            </span>
          </div>

          <div className="cofat-form-group">
            <label className="cofat-terms-agreement">
              <input type="checkbox" required />
              <span>
                {t.agreeToTerms || 'I agree to the'}
                <button type="button" className="cofat-terms-link">
                  {t.termsOfService || 'Terms of Service'}
                </button>
                {t.and || 'and'}
                <button type="button" className="cofat-terms-link">
                  {t.privacyPolicy || 'Privacy Policy'}
                </button>
              </span>
            </label>
          </div>

          <motion.button
            type="submit"
            className="cofat-auth-submit-button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={!formData.firstName || !formData.lastName || !formData.email || !formData.password || !formData.confirmPassword}
          >
            {t.createAccount || 'Create Account'}
          </motion.button>

          <div className="cofat-auth-divider">
            <span>{t.alreadyHaveAccount || 'Already have an account?'}</span>
          </div>

          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <span style={{ color: 'var(--text-color-muted)' }}>
              {t.loginPrompt || 'Login to your account'}
            </span>
            <button
              type="button"
              className="cofat-auth-switch-button"
              onClick={onSwitchToLogin}
            >
              {t.login || 'Login'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default Signup;