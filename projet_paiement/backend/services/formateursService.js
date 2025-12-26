const db = require('../db');

// In formateursService.js - update getAllFormateurs and getFormateurById
exports.getAllFormateurs = () => {
  return new Promise((resolve, reject) => {
    const sql = `
      SELECT
        user_id AS id, fullName, email, password, cin, address, rib, bank, createdAt
      FROM formateurs
    `;
    db.query(sql, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
};

exports.getFormateurById = (id) => {
  return new Promise((resolve, reject) => {
    const sql = `
      SELECT 
        user_id AS id, fullName, email, password, cin, address, rib, bank 
      FROM formateurs WHERE user_id = ?
    `;
    db.query(sql, [id], (err, results) => {
      if (err) return reject(err);
      resolve(results[0]);
    });
  });
};

exports.updateFormateur = (id, formateur) => {
  return new Promise((resolve, reject) => {
    const sql = `
      UPDATE formateurs 
      SET fullName = ?, email = ?, cin = ?, address = ?, rib = ?, bank = ? 
      WHERE user_id = ?
    `;
    db.query(sql, [
      formateur.fullName, 
      formateur.email, 
      formateur.cin, 
      formateur.address, 
      formateur.rib, 
      formateur.bank, 
      id
    ], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

exports.updateFormateurPassword = (id, currentPassword, newPassword) => {
  return new Promise((resolve, reject) => {
    // First verify current password
    const verifySql = "SELECT * FROM formateurs WHERE user_id = ? AND password = ?";
    db.query(verifySql, [id, currentPassword], (err, results) => {
      if (err) return reject(err);
      
      if (results.length === 0) {
        return reject(new Error("Current password is incorrect"));
      }
      
      // Update password
      const updateSql = "UPDATE formateurs SET password = ? WHERE user_id = ?";
      db.query(updateSql, [newPassword, id], (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  });
};

exports.deleteFormateur = (id) => {
  return new Promise((resolve, reject) => {
    const sql = "DELETE FROM formateurs WHERE user_id = ?";
    db.query(sql, [id], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

exports.createFormateur = (data) => {
  return new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO formateurs (user_id, fullName, email, password, cin, address, rib, bank)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const { user_id, fullName, email, password, cin, address, rib, bank } = data;

    if (!user_id) return reject(new Error("user_id is required"));

    db.query(sql, [user_id, fullName, email, password, cin, address, rib, bank], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};