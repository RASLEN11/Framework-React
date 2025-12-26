import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';
import { useUser } from '../../../context/UserContext';
import './Settings.css';

const Settings = ({ isDarkTheme, toggleTheme }) => {
  const { user } = useUser(); // get current admin user
  const [activeSection, setActiveSection] = useState('profile');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Prefill form with current user info
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        fullName: user.name || '',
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
      const res = await axios.get(`http://localhost:5000/api/users`);
      return res.data.some(u => u.email === email && u.id !== user.id);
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

      // PROFILE UPDATE
      if (activeSection === 'profile') {
        const emailExists = await checkEmailExists(email);
        if (emailExists) {
          Swal.fire({
            icon: 'warning',
            title: 'Email Already Exists',
            text: 'This email is already used by another user',
            confirmButtonColor: '#3b82f6',
          });
          setIsLoading(false);
          return;
        }

        // Check if password fields are all empty → just update profile
        const passwordTouched = currentPassword || newPassword || confirmPassword;

        if (!passwordTouched) {
          // update profile only
          await axios.put(`http://localhost:5000/api/users/${user.id}`, {
            name: fullName,
            email: email
          });
          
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
          setIsLoading(false);
          return;
        }

        // If any password field is touched, validate and update password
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

        if (currentPassword !== user.password) {
          Swal.fire({
            icon: 'error',
            title: 'Incorrect Password',
            text: 'Current password is incorrect',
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

        await axios.put(`http://localhost:5000/api/users/${user.id}/password`, {
          currentPassword,
          newPassword
        });

        // Update profile as well if it changed
        if (fullName !== user.name || email !== user.email) {
          await axios.put(`http://localhost:5000/api/users/${user.id}`, {
            name: fullName,
            email: email
          });
        }

        Swal.fire({
          toast: true,
          icon: 'success',
          title: 'Profile and password updated successfully',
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
      console.error('Error updating settings:', error);
      
      let errorMessage = 'An error occurred while updating settings';
      if (error.response) {
        errorMessage = error.response.data.message || errorMessage;
      }
      
      Swal.fire({
        icon: 'error',
        title: 'Update Failed',
        text: errorMessage,
        confirmButtonColor: '#3b82f6',
      });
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

    const map = {
      0: { text: 'Very Weak', class: 'strength-weak' },
      1: { text: 'Weak', class: 'strength-weak' },
      2: { text: 'Medium', class: 'strength-medium' },
      3: { text: 'Strong', class: 'strength-strong' },
      4: { text: 'Very Strong', class: 'strength-strong' }
    };
    return { strength: (strength / 4) * 100, ...map[strength] };
  };

  const passwordStrength = calculatePasswordStrength(formData.newPassword);

  return (
    <div className={`settings-page ${isDarkTheme ? 'dark-theme' : ''}`}>
      <div className="settings-container">
        <div className="settings-header">
          <h1>Settings</h1>
          <p>Manage your preferences and account settings</p>
        </div>
        <div className="settings-layout">
          <div className="settings-sidebar">
            <button
              className={activeSection === 'profile' ? 'active' : ''}
              onClick={() => setActiveSection('profile')}
            >
              Profile
            </button>
            <button
              className={activeSection === 'security' ? 'active' : ''}
              onClick={() => setActiveSection('security')}
            >
              Security
            </button>
          </div>
          <div className="settings-content">
            <form onSubmit={handleSubmit}>
              {activeSection === 'profile' && (
                <>
                  <label>Full Name</label>
                  <input
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                  />
                  <label>Email</label>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </>
              )}

              {activeSection === 'security' && (
                <>
                  <label>Current Password</label>
                  <input
                    type="password"
                    name="currentPassword"
                    value={formData.currentPassword}
                    onChange={handleInputChange}
                  />
                  <label>New Password</label>
                  <input
                    type="password"
                    name="newPassword"
                    value={formData.newPassword}
                    onChange={handleInputChange}
                  />
                  {formData.newPassword && (
                    <div className="password-strength">
                      <div className="strength-bar">
                        <div
                          className={`strength-fill ${passwordStrength.class}`}
                          style={{ width: `${passwordStrength.strength}%` }}
                        ></div>
                      </div>
                      <p>Password strength: {passwordStrength.text}</p>
                    </div>
                  )}
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                  />
                  {formData.confirmPassword && formData.newPassword !== formData.confirmPassword && (
                    <p style={{ color: 'red' }}>Passwords do not match</p>
                  )}
                </>
              )}

              <div className="form-actions">
                <button type="submit" disabled={isLoading}>
                  {isLoading ? 'Saving...' : 'Save Changes'}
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