// Comptable.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Comptables.css';

const Comptable = ({ isDarkTheme }) => {
  const [comptables, setComptables] = useState([]);

  // Fetch comptables from backend
  const fetchComptables = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/comptables");
      setComptables(res.data);
    } catch (err) {
      console.error("Error fetching comptables:", err);
    }
  };

  useEffect(() => {
    fetchComptables();
  }, []);

  const handleDelete = async (comptableId) => {
    if (!window.confirm("Are you sure you want to delete this comptable?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/comptables/${comptableId}`);
      setComptables(prev => prev.filter(c => c.id !== comptableId));
    } catch (err) {
      console.error("Error deleting comptable:", err);
    }
  };

  const toggleStatus = async (id) => {
    const comptable = comptables.find(c => c.id === id);
    const newStatus = comptable.status === 'Active' ? 'Inactive' : 'Active';
    try {
      await axios.put(`http://localhost:5000/api/comptables/${id}/status`, { status: newStatus });
      setComptables(prev => prev.map(c => c.id === id ? { ...c, status: newStatus } : c));
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  // Generate initials for avatar
  const getInitials = (name) => {
    if (!name) return "U";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <div className={`comptable-page ${isDarkTheme ? 'dark-theme' : ''}`}>
      <div className="comptable-container">

        {/* Header */}
        <div className="comptable-header">
          <div className="header-content">
            <h1 className="comptable-title">Comptable Management</h1>
            <p className="comptable-subtitle">Manage accountants and their credentials</p>
          </div>
        </div>

        {/* Comptables List */}
        <div className="comptables-list">
          <div className="list-header">
            <h3>Comptables List ({comptables.length})</h3>
          </div>

          {comptables.length === 0 ? (
            <div className="empty-state">
              <i className="fas fa-user-tie"></i>
              <h4>No comptables found</h4>
              <p>There are no comptables to display</p>
            </div>
          ) : (
            <div className="comptables-table-container">
              <table className="comptables-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {comptables.map((c) => (
                    <tr key={c.id}>
                      <td>#{c.id}</td>
                      <td>
                        <div className="comptable-info">
                          <div className="comptable-avatar">{getInitials(c.fullName)}</div>
                          <span className="comptable-name">{c.fullName}</span>
                        </div>
                      </td>
                      <td>{c.email}</td>
                      <td>
                        <button
                          className={`status-toggle ${c.status === 'Active' ? 'active' : 'inactive'}`}
                          onClick={() => toggleStatus(c.id)}
                        >
                          {c.status}
                        </button>
                      </td>
                      <td>
                        <button className="delete-comptable-btn" onClick={() => handleDelete(c.id)}>
                          <i className="fas fa-trash"></i> Delete
                        </button>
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

export default Comptable;