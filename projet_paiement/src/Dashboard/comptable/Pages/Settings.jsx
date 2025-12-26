import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';
import { useUser } from '../../../context/UserContext';
import '../Styles/Settings.css';

const Settings = ({ isDarkTheme, toggleTheme }) => {
  const { user } = useUser(); // Get current comptable user from context
  const [activeSection, setActiveSection] = useState('profile');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Prefill form with current user info from UserContext
  useEffect(() => {
    if (user) {
      console.log('User context data:', user); // Debug: see what's in user object
      setFormData(prev => ({
        ...prev,
        fullName: user.fullName || user.name || '',
        email: user.email || ''
      }));
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const checkEmailExists = async (email) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/comptables`);
      return res.data.some(u => u.email === email && u.id !== user.id); // Changed to user.id
    } catch (error) {
      console.error('Error checking email:', error);
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (!user) {
        Swal.fire({
          icon: 'error',
          title: 'Login Required',
          text: 'User not logged in',
          confirmButtonColor: '#3b82f6',
        });
        setIsLoading(false);
        return;
      }

      const { currentPassword, newPassword, confirmPassword, fullName, email } = formData;

      console.log('Form submission - Active section:', activeSection);
      console.log('User object:', user); // Debug: check entire user object
      console.log('User ID:', user.id); // Changed to user.id
      console.log('Form data:', { fullName, email });

      // PROFILE UPDATE
      if (activeSection === 'profile') {
        const emailExists = await checkEmailExists(email);
        if (emailExists) {
          Swal.fire({
            icon: 'warning',
            title: 'Email Already Exists',
            text: 'This email is already used by another accountant',
            confirmButtonColor: '#3b82f6',
          });
          setIsLoading(false);
          return;
        }

        // Update profile only - FIXED: using user.id instead of user.user_id
        console.log('Making API call to update profile...');
        const response = await axios.put(`http://localhost:5000/api/comptables/${user.id}`, {
          fullName: fullName,
          email: email
        });
        
        console.log('API Response:', response);
        
        Swal.fire({
          toast: true,
          icon: 'success',
          title: 'Profile updated successfully',
          position: 'top',
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
          background: isDarkTheme ? '#1e293b' : '#ffffff',
          color: isDarkTheme ? '#f1f5f9' : '#1e293b',
          borderRadius: '12px'
        });
      }

      // SECURITY UPDATE (Password only)
      else if (activeSection === 'security') {
        if (!currentPassword || !newPassword || !confirmPassword) {
          Swal.fire({
            icon: 'warning',
            title: 'Missing Password Fields',
            text: 'Please fill in all password fields',
            confirmButtonColor: '#3b82f6',
          });
          setIsLoading(false);
          return;
        }

        if (newPassword !== confirmPassword) {
          Swal.fire({
            icon: 'warning',
            title: 'Password Mismatch',
            text: 'New passwords do not match',
            confirmButtonColor: '#3b82f6',
          });
          setIsLoading(false);
          return;
        }

        if (newPassword === currentPassword) {
          Swal.fire({
            icon: 'warning',
            title: 'Same Password',
            text: 'New password cannot be the same as the current password',
            confirmButtonColor: '#3b82f6',
          });
          setIsLoading(false);
          return;
        }

        // CORRECT PASSWORD UPDATE API CALL - FIXED: using user.id
        await axios.put(`http://localhost:5000/api/comptables/${user.id}/password`, {
          currentPassword,
          newPassword
        });

        Swal.fire({
          toast: true,
          icon: 'success',
          title: 'Password updated successfully',
          position: 'top',
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
          background: isDarkTheme ? '#1e293b' : '#ffffff',
          color: isDarkTheme ? '#f1f5f9' : '#1e293b',
          borderRadius: '12px'
        });
        
        setFormData(prev => ({
          ...prev,
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        }));
      }
    } catch (error) {
      console.error('Full error details:', error);
      
      // Enhanced error handling
      if (error.response) {
        // Server responded with error status
        const errorMessage = error.response.data.message || 'An error occurred while updating settings';
        
        // Specific handling for password errors
        if (error.response.status === 400 && errorMessage.includes('Current password is incorrect')) {
          Swal.fire({
            icon: 'error',
            title: 'Incorrect Password',
            text: 'Current password is incorrect. Please try again.',
            confirmButtonColor: '#3b82f6',
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Update Failed',
            text: errorMessage,
            confirmButtonColor: '#3b82f6',
          });
        }
      } else if (error.request) {
        // Request was made but no response received
        Swal.fire({
          icon: 'error',
          title: 'Network Error',
          text: 'Please check your connection and try again.',
          confirmButtonColor: '#3b82f6',
        });
      } else {
        // Something else happened
        Swal.fire({
          icon: 'error',
          title: 'Unexpected Error',
          text: 'An unexpected error occurred. Please try again.',
          confirmButtonColor: '#3b82f6',
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const calculatePasswordStrength = (password) => {
    if (!password) return { strength: 0, text: '', class: '' };
    
    let strength = 0;
    if (password.length >= 8) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    
    const strengthMap = {
      0: { text: 'Very Weak', class: 'strength-weak' },
      1: { text: 'Weak', class: 'strength-weak' },
      2: { text: 'Medium', class: 'strength-medium' },
      3: { text: 'Strong', class: 'strength-strong' },
      4: { text: 'Very Strong', class: 'strength-strong' }
    };
    
    return { strength: (strength / 4) * 100, ...strengthMap[strength] };
  };

  const passwordStrength = calculatePasswordStrength(formData.newPassword);

  const settingsSections = [
    { id: 'profile', label: 'Profile', icon: 'fas fa-user' },
    { id: 'security', label: 'Security', icon: 'fas fa-lock' }
  ];

  const renderProfileSection = () => (
    <div className="settings-section">
      <div className="section-header">
        <h3 className="section-title">Profile Information</h3>
        <p className="section-description">
          Manage your personal information
        </p>
      </div>

      <div className="settings-form">
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="fullName">Full Name *</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email address"
              required
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderSecuritySection = () => (
    <div className="settings-section">
      <div className="section-header">
        <h3 className="section-title">Account Security</h3>
        <p className="section-description">
          Change your password to secure your account
        </p>
      </div>

      <div className="settings-form">
        <div className="form-grid">
          <div className="form-group full-width">
            <label htmlFor="currentPassword">Current Password *</label>
            <input
              type="password"
              id="currentPassword"
              name="currentPassword"
              value={formData.currentPassword}
              onChange={handleInputChange}
              placeholder="Enter your current password"
              required
            />
          </div>

          <div className="form-group full-width">
            <label htmlFor="newPassword">New Password *</label>
            <input
              type="password"
              id="newPassword"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleInputChange}
              placeholder="Enter your new password"
              required
            />
            {formData.newPassword && (
              <div className="password-strength">
                <div className="strength-bar">
                  <div 
                    className={`strength-fill ${passwordStrength.class}`}
                    style={{ width: `${passwordStrength.strength}%` }}
                  ></div>
                </div>
                <div className="strength-text">
                  Password strength: {passwordStrength.text}
                </div>
              </div>
            )}
          </div>

          <div className="form-group full-width">
            <label htmlFor="confirmPassword">Confirm New Password *</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              placeholder="Confirm your new password"
              required
            />
            {formData.confirmPassword && formData.newPassword !== formData.confirmPassword && (
              <div className="help-text" style={{color: '#dc2626'}}>
                Passwords do not match
              </div>
            )}
          </div>
        </div>

        <div className="password-requirements">
          <h4>Password requirements:</h4>
          <ul>
            <li>At least 8 characters</li>
            <li>At least one uppercase letter</li>
            <li>At least one number</li>
            <li>At least one special character</li>
          </ul>
        </div>
      </div>
    </div>
  );

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'profile':
        return renderProfileSection();
      case 'security':
        return renderSecuritySection();
      default:
        return renderProfileSection();
    }
  };

  return (
    <div className={`settings-page ${isDarkTheme ? 'dark-theme' : ''}`}>
      <div className="settings-container">
        {/* Header */}
        <div className="settings-header">
          <div className="header-content">
            <h1 className="settings-title">Accountant Settings</h1>
            <p className="settings-subtitle">
              Manage your accountant account preferences and settings
            </p>
          </div>
        </div>

        <div className="settings-layout">
          {/* Sidebar Navigation */}
          <div className="settings-sidebar">
            <nav className="settings-nav">
              {settingsSections.map(section => (
                <div key={section.id} className="settings-nav-item">
                  <button
                    className={`settings-nav-btn ${activeSection === section.id ? 'active' : ''}`}
                    onClick={() => setActiveSection(section.id)}
                  >
                    <i className={section.icon}></i>
                    {section.label}
                  </button>
                </div>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="settings-content">
            <form onSubmit={handleSubmit}>
              {renderActiveSection()}

              {/* Form Actions */}
              <div className="form-actions">
                <button 
                  type="submit" 
                  className="save-btn"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      Saving...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-save"></i>
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;