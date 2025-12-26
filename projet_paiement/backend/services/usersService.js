const db = require('../db');
const formateursService = require('./formateursService');
const coordinateursService = require('./coordinateursService');
const comptablesService = require('./comptablesService');

exports.getAllUsers = () => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT user_id AS id, name, email, password, role FROM users WHERE role = 'user'";
    db.query(sql, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
};

exports.updateUserProfile = (id, { name, email }) => {
  return new Promise((resolve, reject) => {
    const sql = "UPDATE users SET name = ?, email = ? WHERE user_id = ?";
    db.query(sql, [name, email, id], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

exports.getUserById = (id) => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT user_id AS id, name, email, password, role FROM users WHERE user_id = ?";
    db.query(sql, [id], (err, results) => {
      if (err) return reject(err);
      resolve(results[0]);
    });
  });
};

exports.updateUserPassword = (id, newPassword) => {
  return new Promise((resolve, reject) => {
    const sql = "UPDATE users SET password = ? WHERE user_id = ?";
    db.query(sql, [newPassword, id], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

exports.updateUserRole = async (id, role) => {
  // Get user info for all special role changes
  const user = await new Promise((resolve, reject) => {
    const sql = "SELECT user_id, name, email, password FROM users WHERE user_id = ?";
    db.query(sql, [id], (err, results) => {
      if (err) return reject(err);
      if (results.length === 0) return reject(new Error("User not found"));
      resolve(results[0]);
    });
  });

  if (role === 'formateur') {
    await formateursService.createFormateur({
      user_id: user.user_id,
      fullName: user.name,
      email: user.email,
      password: user.password,
      cin: "00000000",
      address: 'Unknown',
      rib: '00000000000000000000',
      bank: 'Unknown'
    });

  } else if (role === 'coordinateur') {
    await coordinateursService.createCoordinateur({
      user_id: user.user_id,
      full_name: user.name,
      fonction: "Coordinateur",
      cin: "00000000",
      rib: "00000000000000000000",
      banque: "UNKNOWN",
      email: user.email,
      password: user.password
    });

  } else if (role === 'comptable') {
    // Create comptable in comptables table
    await comptablesService.createComptable({
      user_id: user.user_id,
      fullName: user.name,
      email: user.email,
      password: user.password,
      status: 'Active' // default status
    });
  }

  // If role change is a special type (formateur, coordinateur, comptable), remove from users table
  if (['formateur', 'coordinateur', 'comptable'].includes(role)) {
    return new Promise((resolve, reject) => {
      const sql = "DELETE FROM users WHERE user_id = ?";
      db.query(sql, [id], (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  }

  // Regular role update
  return new Promise((resolve, reject) => {
    const sql = "UPDATE users SET role = ? WHERE user_id = ?";
    db.query(sql, [role, id], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};