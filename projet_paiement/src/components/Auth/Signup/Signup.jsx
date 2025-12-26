// SignUp.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';
import './Signup.css';
import axios from 'axios';

const SignUp = ({ onToggleForm, onSignUp, isDarkTheme }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName) {
      newErrors.fullName = 'Full Name is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  if (validateForm()) {
    try {
      // Envoi des données d'inscription au backend
      const response = await axios.post('http://localhost:5000/api/auth/register', {
        name: formData.fullName,
        email: formData.email,
        password: formData.password
      });

      Swal.fire({
          toast: true,
          icon: 'success',
          title: `${response.data.message || 'Account Successfully Created , Wait for the director to give you the suitable role , wait for 24 hours'}`,
          position: 'top',
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
          background: '#ffffffff',
          color: '#28a745',
          borderRadius: '19px'
        });

      // Après réussite, redirection vers la page de connexion
      navigate('/login');
    } catch (error) {
      console.error('Error in creating the account ! :', error);

      if (error.response) {
        // Erreur renvoyée par le serveur
        Swal.fire({
          toast: true,
          icon: 'error',
          title: `${error.response.data.message ||' - Error in creating the account ! :'}`,
          position: 'top',
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
          background: '#ffffffff',
          color: '#dc3545',
          borderRadius: '19px'
        });
      } else {
        // Erreur de connexion (backend non accessible)
        Swal.fire({
          toast: true,
          icon: 'error',
          title: "Server connection error !",
          position: 'top',
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
          background: '#ffffffff',
          color: '#dc3545',
          borderRadius: '19px'
        });
      }
    }
  }
};


  const handleSocialSignup = (provider) => {
    console.log(`Sign with ${provider}`);
    // Here you'll integrate social authentication
  };

  const handleLoginRedirect = () => {
    // If onToggleForm prop is provided, use it (for modal/toggle behavior)
    // Otherwise, use React Router navigation
    if (onToggleForm) {
      onToggleForm();
    } else {
      navigate('/login');
    }
  };

  return (
    <div className={`signup-container ${isDarkTheme ? 'dark-theme' : 'light-theme'}`}>
      <div className="signup-card">
        {/* Header */}
        <div className="signup-header">
          <div className="logo">
            <div className="logo-icon">
              <i className="fas fa-user-plus"></i>
            </div>
            <span className="logo-text">Sign Up</span>
          </div>
          <h1 className="signup-title">Create Account</h1>
          <p className="signup-subtitle">Join your command center</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="signup-form">
          {/* Full Name and Email in same row */}
          <div className="form-row">
            <div className="form-group form-group-half">
              <label htmlFor="fullName" className="form-label">
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                className={`form-input ${errors.fullName ? 'error' : ''}`}
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
              />
              {errors.fullName && <span className="error-message">{errors.fullName}</span>}
            </div>

            <div className="form-group form-group-half">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>
          </div>

          {/* Password and Confirm Password in same row */}
          <div className="form-row">
            <div className="form-group form-group-half">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                className={`form-input ${errors.password ? 'error' : ''}`}
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-group form-group-half">
              <label htmlFor="confirmPassword" className="form-label">
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
            </div>
          </div>

          {/* Submit Button */}
          <button type="submit" className="signup-button">
            Create Account →
          </button>

          {/* Divider */}
          <div className="divider">
            <span>or continue with</span>
          </div>

          {/* Social Login */}
          <div className="social-buttons">
            <button
              type="button"
              className="social-button google"
              onClick={() => handleSocialSignup('google')}
            >
              <i className="fab fa-google"></i>
              Google
            </button>
            <button
              type="button"
              className="social-button facebook"
              onClick={() => handleSocialSignup('facebook')}
            >
              <i className="fab fa-facebook-f"></i>
              Facebook
            </button>
          </div>

          {/* Footer */}
          <div className="signup-footer">
            <p>
              Already have an account?{' '}
              <button type="button" className="toggle-link" onClick={handleLoginRedirect}>
                Login
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;