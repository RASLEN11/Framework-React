import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';
import './Login.css';
import { useUser } from '../../../context/UserContext';

const Login = ({ onToggleForm, isDarkTheme }) => {
  const navigate = useNavigate();
  const { login } = useUser(); // <-- Get login function from context

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  try {
    const response = await axios.post('http://localhost:5000/api/auth/login', formData);

    if (response.data.message === 'Login successful') {
      const user = response.data.user;

      // Debug: Log the complete user object
      console.log('Complete user data from login:', user);

      // Set user in context
      login(user);

      // Redirect and show welcome toast based on role
      const roleRedirects = {
        user: '/dashboard',
        admin: '/admin',
        coordinateur: '/coordinateur',
        formateur: '/formateur',
        comptable: '/comptable'
      };

      const redirectPath = roleRedirects[user.role];

      if (!redirectPath) {
        Swal.fire({
          toast: true,
          icon: 'error',
          title: 'Invalid role',
          position: 'top',
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
          background: '#ffffffff',
          color: '#dc3545',
          borderRadius: '19px'
        });
        return;
      }

      if (user.role === 'user') {
        Swal.fire({
          toast: true,
          icon: 'info',
          title: 'Contact the director to gain your permission!',
          position: 'top',
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
          background: '#ffffffff',
          color: '#000000ff',
          borderRadius: '19px'
        });
      } else {
        Swal.fire({
          toast: true,
          icon: 'info',
          title: `Welcome ${user.name}`,
          position: 'top',
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
          background: '#ffffffff',
          color: '#000000ff',
          borderRadius: '19px'
        });
      }

      navigate(redirectPath);
    }
  } catch (error) {
    console.error('Login error:', error);
    Swal.fire({
      toast: true,
      icon: 'error',
      title: error.response?.data?.message || 'Server not reachable',
      position: 'top',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      background: '#ffffffff',
      color: '#dc3545',
      borderRadius: '19px'
    });
  }
};

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';

    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`);
    // Social login logic can go here
  };

  const handleSignupRedirect = () => {
    if (onToggleForm) onToggleForm();
    else navigate('/signup');
  };

  return (
    <div className={`login-container ${isDarkTheme ? 'dark-theme' : 'light-theme'}`}>
      <div className="login-card">
        {/* Header */}
        <div className="login-header">
          <div className="logo">
            <div className="logo-icon">
              <i className="fas fa-user-circle"></i>
            </div>
            <span className="logo-text">Login</span>
          </div>
          <h1 className="login-title">Welcome Back</h1>
          <p className="login-subtitle">Sign in to your account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="login-form">
          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email</label>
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

          {/* Password Field */}
          <div className="form-group">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              className={`form-input ${errors.password ? 'error' : ''}`}
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>

          {/* Options */}
          <div className="form-options">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="checkbox-input"
              />
              <span className="checkmark"></span>
              Remember me
            </label>
            <a href="#forgot" className="forgot-link">Forgot password?</a>
          </div>

          {/* Submit Button */}
          <button type="submit" className="login-button">Sign In →</button>

          {/* Divider */}
          <div className="divider"><span>or continue with</span></div>

          {/* Social Login */}
          <div className="social-buttons">
            <button type="button" className="social-button google" onClick={() => handleSocialLogin('google')}>
              <i className="fab fa-google"></i> Google
            </button>
            <button type="button" className="social-button facebook" onClick={() => handleSocialLogin('facebook')}>
              <i className="fab fa-facebook-f"></i> Facebook
            </button>
          </div>

          {/* Footer */}
          <div className="login-footer">
            <p>
              Don't have an account?{' '}
              <button type="button" className="toggle-link" onClick={handleSignupRedirect}>
                Sign up
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;