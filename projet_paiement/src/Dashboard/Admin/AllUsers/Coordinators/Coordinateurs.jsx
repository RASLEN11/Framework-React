// Coordinateur.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Coordinateurs.css';

const Coordinateur = ({ isDarkTheme }) => {
  const [coordinateurs, setCoordinateurs] = useState([]);

  // Fetch coordinateurs
  const fetchCoordinateurs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/coordinateurs");
      setCoordinateurs(res.data);
    } catch (err) {
      console.error("Error fetching coordinateurs:", err);
    }
  };

  useEffect(() => {
    fetchCoordinateurs();
  }, []);

  const handleDelete = async (coordinateurId) => {
    if (!window.confirm("Are you sure you want to delete this coordinateur?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/coordinateurs/${coordinateurId}`);
      setCoordinateurs(prev => prev.filter(c => c.id !== coordinateurId));
    } catch (err) {
      console.error("Error deleting coordinateur:", err);
    }
  };

  const toggleStatus = (id) => {
    setCoordinateurs(prev =>
      prev.map(c =>
        c.id === id
          ? { ...c, status: c.status === "Active" ? "Inactive" : "Active" }
          : c
      )
    );
  };

  const formatRIB = (rib) => rib.replace(/(.{4})/g, '$1 ').trim();
  const formatCIN = (cin) => cin.toUpperCase();

  const getInitials = (name) => {
    if (!name) return "U";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <div className={`coordinateur-page ${isDarkTheme ? 'dark-theme' : ''}`}>
      <div className="coordinateur-container">

        {/* Header */}
        <div className="coordinateur-header">
          <div className="header-content">
            <h1 className="coordinateur-title">Coordinateur Management</h1>
            <p className="coordinateur-subtitle">Manage coordinators and their information</p>
          </div>
        </div>

        {/* LIST SECTION */}
        <div className="coordinateurs-list">
          <div className="list-header">
            <h3>Coordinateurs List ({coordinateurs.length})</h3>
          </div>

          {coordinateurs.length === 0 ? (
            <div className="empty-state">
              <i className="fas fa-user-tie"></i>
              <h4>No coordinateurs found</h4>
              <p>Start by adding your first coordinateur</p>
            </div>
          ) : (
            <div className="coordinateurs-table-container">
              <table className="coordinateurs-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Full Name</th>
                    <th>Fonction</th>
                    <th>N° CIN</th>
                    <th>RIB</th>
                    <th>Banque</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {coordinateurs.map((c) => (
                    <tr key={c.id}>
                      <td>#{c.id}</td>
                      <td>
                        <div className="coordinateur-info">
                          <div className="coordinateur-avatar">
                            {getInitials(c.full_name)}
                          </div>
                          <span className="coordinateur-name">{c.full_name}</span>
                        </div>
                      </td>
                      <td>{c.fonction}</td>
                      <td>{formatCIN(c.cin)}</td>
                      <td>{formatRIB(c.rib)}</td>
                      <td>{c.banque}</td>
                      <td>
                        <button
                          className={`status-toggle ${c.status === "Active" ? "active" : "inactive"}`}
                          onClick={() => toggleStatus(c.id)}
                        >
                          {c.status}
                        </button>
                      </td>
                      <td>
                        <button
                          className="delete-coordinateur-btn"
                          onClick={() => handleDelete(c.id)}
                        >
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

export default Coordinateur;