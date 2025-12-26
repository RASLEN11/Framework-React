const db = require('../db');

exports.getAllCoordinateurs = () => {
  return new Promise((resolve, reject) => {
    const sql = `
      SELECT 
        user_id AS id,
        full_name,
        email,
        password,
        fonction,
        cin,
        rib,
        banque,
        status,
        createdAt
      FROM coordinateurs
    `;
    db.query(sql, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
};

exports.deleteCoordinateur = (id) => {
  return new Promise((resolve, reject) => {
    const sql = "DELETE FROM coordinateurs WHERE user_id = ?";
    db.query(sql, [id], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

exports.getCoordinateurById = (id) => {
  return new Promise((resolve, reject) => {
    const sql = `
      SELECT 
        user_id AS id, full_name, email, password, fonction, cin, rib, banque 
      FROM coordinateurs WHERE user_id = ?
    `;
    db.query(sql, [id], (err, results) => {
      if (err) return reject(err);
      resolve(results[0]);
    });
  });
};

exports.updateCoordinateur = (id, coordinateur) => {
  return new Promise((resolve, reject) => {
    const sql = `
      UPDATE coordinateurs 
      SET full_name = ?, email = ?, fonction = ?, cin = ?, rib = ?, banque = ? 
      WHERE user_id = ?
    `;
    db.query(sql, [
      coordinateur.full_name, 
      coordinateur.email, 
      coordinateur.fonction,
      coordinateur.cin, 
      coordinateur.rib, 
      coordinateur.banque, 
      id
    ], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

exports.updateCoordinateurPassword = (id, currentPassword, newPassword) => {
  return new Promise((resolve, reject) => {
    const verifySql = "SELECT * FROM coordinateurs WHERE user_id = ? AND password = ?";
    db.query(verifySql, [id, currentPassword], (err, results) => {
      if (err) return reject(err);
      
      if (results.length === 0) {
        return reject(new Error("Current password is incorrect"));
      }
      
      const updateSql = "UPDATE coordinateurs SET password = ? WHERE user_id = ?";
      db.query(updateSql, [newPassword, id], (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  });
};

exports.createCoordinateur = (data) => {
  return new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO coordinateurs 
      (user_id, full_name, email,
        password, fonction, cin, rib, banque)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const {
      user_id,
      full_name,
      email,
      password,
      fonction,
      cin,
      rib,
      banque
    } = data;

    if (!user_id) return reject(new Error("user_id is required"));

    db.query(sql, [
      user_id,
      full_name,
      email,
      password,
      fonction,
      cin,
      rib,
      banque
    ], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};