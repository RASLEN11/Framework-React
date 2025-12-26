// Session.jsx
import React, { useState } from 'react';
import './Session.css';

const Session = ({ isDarkTheme }) => {
  const [sessions, setSessions] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentSession, setCurrentSession] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    className: '',
    specialty: '',
    promotion: '',
    level: '',
    semester: '',
    startDate: '',
    endDate: '',
    instructor: '',
    coordinator: ''
  });

  // Mock data for dropdowns
  const classes = ['Class A', 'Class B', 'Class C', 'Class D'];
  const specialties = ['Computer Science', 'Mathematics', 'Physics', 'Chemistry', 'Biology'];
  const promotions = ['2024', '2025', '2026', '2027'];
  const levels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
  const semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4'];
  const instructors = ['Marie Dupont', 'Jean Martin', 'Sophie Laurent', 'Pierre Moreau'];
  const coordinators = ['Alice Bernard', 'Thomas Petit', 'Julie Robert', 'Michel Blanc'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isEditing) {
      // Update existing session
      setSessions(prev => prev.map(session =>
        session.id === currentSession.id
          ? { ...formData, id: currentSession.id }
          : session
      ));
    } else {
      // Create new session
      const newSession = {
        ...formData,
        id: Date.now().toString()
      };
      setSessions(prev => [...prev, newSession]);
    }

    resetForm();
    setShowModal(false);
  };

  const handleEdit = (session) => {
    setFormData(session);
    setCurrentSession(session);
    setIsEditing(true);
    setShowModal(true);
  };

  const handleDelete = (sessionId) => {
    if (window.confirm('Are you sure you want to delete this session?')) {
      setSessions(prev => prev.filter(session => session.id !== sessionId));
    }
  };

  const resetForm = () => {
    setFormData({
      className: '',
      specialty: '',
      promotion: '',
      level: '',
      semester: '',
      startDate: '',
      endDate: '',
      instructor: '',
      coordinator: ''
    });
    setIsEditing(false);
    setCurrentSession(null);
  };

  const handleCancel = () => {
    resetForm();
    setShowModal(false);
  };

  const openCreateModal = () => {
    resetForm();
    setShowModal(true);
  };

  // Calculate session status based on dates
  const getSessionStatus = (startDate, endDate) => {
    const today = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (today < start) {
      return { status: 'planned', label: 'Planned', color: '#f59e0b' };
    } else if (today >= start && today <= end) {
      return { status: 'active', label: 'Active', color: '#10b981' };
    } else {
      return { status: 'completed', label: 'Completed', color: '#6b7280' };
    }
  };

  return (
    <div className={`session-page ${isDarkTheme ? 'dark-theme' : ''}`}>
      <div className="session-container">
        {/* Header Section */}
        <div className="session-header">
          <div className="header-content">
            <h1 className="session-title">Session Management</h1>
          </div>
          <button 
            className="create-session-btn"
            onClick={openCreateModal}
          >
            <i className="fas fa-plus"></i>
            New Session
          </button>
        </div>

        {/* Sessions List */}
        <div className="sessions-list">
          <div className="list-header">
            <h3>Sessions List ({sessions.length})</h3>
            <div className="list-actions">
              <div className="search-box">
                <i className="fas fa-search"></i>
                <input 
                  type="text" 
                  placeholder="Search for a session..." 
                  className="search-input"
                />
              </div>
              <button className="filter-btn">
                <i className="fas fa-filter"></i>
                Filter
              </button>
              <button className="export-btn">
                <i className="fas fa-download"></i>
                Export
              </button>
            </div>
          </div>

          {sessions.length === 0 ? (
            <div className="empty-state">
              <i className="fas fa-calendar-plus"></i>
              <h4>No session created</h4>
              <p>Start by creating your first training session</p>
            </div>
          ) : (
            <div className="sessions-grid">
              {sessions.map(session => {
                const status = getSessionStatus(session.startDate, session.endDate);
                return (
                  <div key={session.id} className="session-card">
                    <div className="session-card-header">
                      <h4 className="session-name">
                        {session.className} - {session.specialty}
                      </h4>
                      <div className="session-actions">
                        <button 
                          className="edit-btn"
                          onClick={() => handleEdit(session)}
                          title="Edit"
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                        <button 
                          className="delete-btn"
                          onClick={() => handleDelete(session.id)}
                          title="Delete"
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      </div>
                    </div>
                    
                    <div className="session-details">
                      <div className="detail-item">
                        <span className="detail-label">Promotion:</span>
                        <span className="detail-value">{session.promotion}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Level:</span>
                        <span className="detail-value">{session.level}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Semester:</span>
                        <span className="detail-value">{session.semester}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Period:</span>
                        <span className="detail-value">
                          {new Date(session.startDate).toLocaleDateString('en-GB')} - {new Date(session.endDate).toLocaleDateString('en-GB')}
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Instructor:</span>
                        <span className="detail-value instructor">{session.instructor}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Coordinator:</span>
                        <span className="detail-value coordinator">{session.coordinator}</span>
                      </div>
                    </div>

                    <div className="session-status">
                      <span 
                        className="status-badge"
                        style={{ 
                          backgroundColor: `${status.color}15`,
                          color: status.color,
                          border: `1px solid ${status.color}30`
                        }}
                      >
                        {status.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Modal for Add/Edit Session */}
      {showModal && (
        <div className="modal-overlay">
          <div className={`modal-content ${isDarkTheme ? 'dark-theme' : ''}`}>
            <div className="modal-header">
              <h2>{isEditing ? 'Edit Session' : 'Create New Session'}</h2>
              <button className="close-modal-btn" onClick={handleCancel}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="session-form">
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="className">Class *</label>
                  <select
                    id="className"
                    name="className"
                    value={formData.className}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select a class</option>
                    {classes.map(cls => (
                      <option key={cls} value={cls}>{cls}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="specialty">Specialty *</label>
                  <select
                    id="specialty"
                    name="specialty"
                    value={formData.specialty}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select a specialty</option>
                    {specialties.map(spec => (
                      <option key={spec} value={spec}>{spec}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="promotion">Promotion *</label>
                  <select
                    id="promotion"
                    name="promotion"
                    value={formData.promotion}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select a promotion</option>
                    {promotions.map(promo => (
                      <option key={promo} value={promo}>{promo}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="level">Level *</label>
                  <select
                    id="level"
                    name="level"
                    value={formData.level}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select a level</option>
                    {levels.map(level => (
                      <option key={level} value={level}>{level}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="semester">Semester *</label>
                  <select
                    id="semester"
                    name="semester"
                    value={formData.semester}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select a semester</option>
                    {semesters.map(sem => (
                      <option key={sem} value={sem}>{sem}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="startDate">Start Date *</label>
                  <input
                    type="date"
                    id="startDate"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="endDate">End Date *</label>
                  <input
                    type="date"
                    id="endDate"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="instructor">Instructor *</label>
                  <select
                    id="instructor"
                    name="instructor"
                    value={formData.instructor}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select an instructor</option>
                    {instructors.map(ins => (
                      <option key={ins} value={ins}>{ins}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="coordinator">Coordinator *</label>
                  <select
                    id="coordinator"
                    name="coordinator"
                    value={formData.coordinator}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select a coordinator</option>
                    {coordinators.map(coord => (
                      <option key={coord} value={coord}>{coord}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={handleCancel}>
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  {isEditing ? 'Update' : 'Create'} Session
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Session;
