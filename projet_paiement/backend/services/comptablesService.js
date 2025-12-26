const db = require('../db');

exports.getAllComptables = () => {
  return new Promise((resolve, reject) => {
    const sql = `SELECT user_id AS id, fullName, email, status FROM comptables`;
    db.query(sql, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
};

exports.getComptableById = (id) => {
  return new Promise((resolve, reject) => {
    const sql = `SELECT user_id, fullName, email, password FROM comptables WHERE user_id = ?`;
    db.query(sql, [id], (err, results) => {
      if (err) return reject(err);
      resolve(results[0]);
    });
  });
};

exports.createComptable = (comptable) => {
  return new Promise((resolve, reject) => {
    const sql = "INSERT INTO comptables (user_id, fullName, email, password, status) VALUES (?, ?, ?, ?, ?)";
    db.query(sql, [comptable.user_id, comptable.fullName, comptable.email, comptable.password, 'Active'], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

exports.updateComptable = (id, comptable) => {
  return new Promise((resolve, reject) => {
    console.log('Updating comptable with ID:', id);
    console.log('Update data:', comptable);
    
    const sql = "UPDATE comptables SET fullName = ?, email = ? WHERE user_id = ?";
    db.query(sql, [comptable.fullName, comptable.email, id], (err, result) => {
      if (err) {
        console.error('Database error:', err);
        return reject(err);
      }
      console.log('Update result:', result);
      console.log('Rows affected:', result.affectedRows);
      resolve(result);
    });
  });
};

exports.updateComptablePassword = (id, currentPassword, newPassword) => {
  return new Promise((resolve, reject) => {
    // First verify current password
    const verifySql = "SELECT * FROM comptables WHERE user_id = ? AND password = ?";
    db.query(verifySql, [id, currentPassword], (err, results) => {
      if (err) return reject(err);
      
      if (results.length === 0) {
        return reject(new Error("Current password is incorrect"));
      }
      
      // Update password
      const updateSql = "UPDATE comptables SET password = ? WHERE user_id = ?";
      db.query(updateSql, [newPassword, id], (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  });
};

exports.deleteComptable = (id) => {
  return new Promise((resolve, reject) => {
    const sql = "DELETE FROM comptables WHERE user_id = ?";
    db.query(sql, [id], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

exports.updateStatus = (id, status) => {
  return new Promise((resolve, reject) => {
    const sql = "UPDATE comptables SET status = ? WHERE user_id = ?";
    db.query(sql, [status, id], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};