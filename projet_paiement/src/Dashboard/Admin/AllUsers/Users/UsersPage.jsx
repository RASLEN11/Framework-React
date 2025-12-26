// UsersPage.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './UsersPage.css';

const UsersPage = ({ isDarkTheme }) => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState('user');

  // Load users from backend
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    axios
      .get('http://localhost:5000/api/users')
      .then((res) => setUsers(res.data))
      .catch((err) => console.error("Error fetching users:", err));
  };

  // Open Edit Role Modal
  const handleAddRole = (user) => {
    setSelectedUser(user);
    setSelectedRole(user.role || 'user');
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedUser(null);
  };

  const handleDeleteUser = (id) => {
  if (window.confirm('Are you sure you want to delete this user?')) {
    axios
      .delete(`http://localhost:5000/api/users/${id}`)
      .then(() => {
        setUsers((prev) => prev.filter((u) => u.id !== id));
      })
      .catch((err) => {
        console.error("Error deleting user:", err);
      });
  }
  };

  // Save role to backend
  const handleSaveRole = () => {
    axios
      .put(`http://localhost:5000/api/users/${selectedUser.id}/role`, {
        role: selectedRole,
      })
      .then(() => {
        // Update UI instantly
        setUsers((prev) =>
          prev.map((u) =>
            u.id === selectedUser.id ? { ...u, role: selectedRole } : u
          )
        );
        closeModal();
        fetchUsers(); 
        
      })
      .catch((err) => {
        console.error("Error saving role:", err);
      });
  };

  // Pretty role labels
  const getRoleDisplayName = (role) => {
    const roleNames = {
      'user': 'User',
      'comptable': 'Accountant',
      'formateur': 'Trainer',
      'cordinateur': 'Coordinator'
    };
    return roleNames[role] || role;
  };

  // Badge colors
  const getRoleBadgeColor = (role) => {
    const colors = {
      'user': '#6b7280',
      'comptable': '#3b82f6',
      'formateur': '#10b981',
      'cordinateur': '#8b5cf6'
    };
    return colors[role] || '#6b7280';
  };

  return (
    <div className={`users-page ${isDarkTheme ? 'dark-theme' : ''}`}>
      <div className="users-container">

        {/* Page Header */}
        <div className="users-header">
          <div className="header-content">
            <h1 className="users-title">User Management</h1>
            <p className="users-subtitle">Manage users and their roles</p>
          </div>
        </div>

        {/* Users List */}
        <div className="users-list">
          <div className="list-header">
            <h3>Users List ({users.length})</h3>
          </div>

          {users.length === 0 ? (
            <div className="empty-state">
              <i className="fas fa-users"></i>
              <h4>No users found</h4>
              <p>No users in the system</p>
            </div>
          ) : (
            <div className="users-table-container">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.id}</td>

                      <td>
                        <div className="user-info">
                          <div className="user-avatar">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="user-name">{user.name}</span>
                        </div>
                      </td>

                      <td>{user.email}</td>

                      <td>
                        <span 
                          className="role-badge"
                          style={{ 
                            backgroundColor: `${getRoleBadgeColor(user.role)}15`,
                            color: getRoleBadgeColor(user.role),
                            border: `1px solid ${getRoleBadgeColor(user.role)}30`
                          }}
                        >
                          {getRoleDisplayName(user.role)}
                        </span>
                      </td>

                      <td>
                        <div className="user-actions">
                          <button
                            className="edit-role-btn"
                            onClick={() => handleAddRole(user)}
                          >
                            <i className="fas fa-user-cog"></i>
                            Edit Role
                          </button>

                          <button
                            className="delete-user-btn"
                            onClick={() => handleDeleteUser(user.id)}
                          >
                            <i className="fas fa-trash"></i>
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

      {/* Role Edit Modal */}
      {modalOpen && selectedUser && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className={`modal-content ${isDarkTheme ? 'dark-theme' : ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>Edit User Role</h2>
              <button className="close-modal-btn" onClick={closeModal}>
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="modal-body">
              <div className="user-info-modal">
                <div className="user-avatar-large">
                  {selectedUser.name.split(' ').map(n => n[0]).join('')}
                </div>

                <div className="user-details">
                  <h4>{selectedUser.name}</h4>
                  <p>{selectedUser.email}</p>
                </div>
              </div>

              <div className="role-selection">
                <h4>Select Role:</h4>

                <div className="radio-group">

                  <label className="radio-option">
                    <input
                      type="radio"
                      name="userRole"
                      value="user"
                      checked={selectedRole === 'user'}
                      onChange={(e) => setSelectedRole(e.target.value)}
                    />
                    <span className="radio-custom"></span>
                    <span>User</span>
                  </label>

                  <label className="radio-option">
                    <input
                      type="radio"
                      name="userRole"
                      value="comptable"
                      checked={selectedRole === 'comptable'}
                      onChange={(e) => setSelectedRole(e.target.value)}
                    />
                    <span className="radio-custom"></span>
                    <span>Accountant</span>
                  </label>

                  <label className="radio-option">
                    <input
                      type="radio"
                      name="userRole"
                      value="formateur"
                      checked={selectedRole === 'formateur'}
                      onChange={(e) => setSelectedRole(e.target.value)}
                    />
                    <span className="radio-custom"></span>
                    <span>Trainer</span>
                  </label>

                  <label className="radio-option">
                    <input
                      type="radio"
                      name="userRole"
                      value="cordinateur"
                      checked={selectedRole === 'cordinateur'}
                      onChange={(e) => setSelectedRole(e.target.value)}
                    />
                    <span className="radio-custom"></span>
                    <span>Coordinator</span>
                  </label>

                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button className="cancel-btn" onClick={closeModal}>
                Cancel
              </button>
              <button className="save-role-btn" onClick={handleSaveRole}>
                Save Changes
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default UsersPage;