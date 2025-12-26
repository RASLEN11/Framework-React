// Formateur.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Formateurs.css';

const Formateur = ({ isDarkTheme }) => {
  const [formateurs, setFormateurs] = useState([]);

  // Fetch formateurs from backend
  const fetchFormateurs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/formateurs');
      setFormateurs(res.data);
    } catch (err) {
      console.error('Error fetching formateurs:', err);
    }
  };

  useEffect(() => {
    fetchFormateurs();
  }, []);

  const handleDelete = async (formateurId) => {
    if (window.confirm('Are you sure you want to delete this formateur?')) {
      try {
        await axios.delete(`http://localhost:5000/api/formateurs/${formateurId}`);
        setFormateurs(prev => prev.filter(f => f.id !== formateurId));
      } catch (err) {
        console.error('Error deleting formateur:', err);
      }
    }
  };

  const formatRIB = (rib) => rib.replace(/(.{4})/g, '$1 ').trim();

  return (
    <div className={`formateur-page ${isDarkTheme ? 'dark-theme' : ''}`}>
      <div className="formateur-container">

        {/* Header */}
        <div className="formateur-header">
          <div className="header-content">
            <h1 className="formateur-title">Formateur Management</h1>
            <p className="formateur-subtitle">Manage trainers and their banking information</p>
          </div>
        </div>

        {/* Formateurs List */}
        <div className="formateurs-list">
          <div className="list-header">
            <h3>Formateurs List ({formateurs.length})</h3>
          </div>

          {formateurs.length === 0 ? (
            <div className="empty-state">
              <i className="fas fa-chalkboard-teacher"></i>
              <h4>No formateurs found</h4>
              <p>Start by adding your first formateur</p>
            </div>
          ) : (
            <div className="formateurs-table-container">
              <table className="formateurs-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Full Name</th>
                    <th>Address</th>
                    <th>RIB</th>
                    <th>Bank</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {formateurs.map((f) => (
                    <tr key={f.id}>
                      <td className="formateur-id">#{f.id}</td>
                      <td>
                        <div className="formateur-info">
                          <div className="formateur-avatar">
                            {f.fullName.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span>{f.fullName}</span>
                        </div>
                      </td>
                      <td className="formateur-address">{f.address}</td>
                      <td className="formateur-rib">{formatRIB(f.rib)}</td>
                      <td>
                        <span className="bank-badge">{f.bank}</span>
                      </td>
                      <td>
                        <div className="formateur-actions">
                          <button
                            className="delete-formateur-btn"
                            onClick={() => handleDelete(f.id)}
                          >
                            <i className="fas fa-trash"></i> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Formateur;