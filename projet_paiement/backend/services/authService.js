const db = require('../db');
const bcrypt = require('bcrypt');

// Authenticate user by email and password
exports.authenticateUser = async (email, password) => {
  return new Promise((resolve, reject) => {
    // First check users table
    const sqlUser = 'SELECT user_id AS id, name, email, password, role FROM users WHERE email = ? AND password = ?';
    db.query(sqlUser, [email, password], (err, results) => {
      if (err) return reject(err);
      if (results.length > 0) return resolve(results[0]);

      // Check formateurs table - include ALL fields
      const sqlFormateur = `
        SELECT 
          user_id AS id, 
          fullName AS name, 
          email, 
          password, 
          cin, 
          address, 
          rib, 
          bank,
          createdAt
        FROM formateurs 
        WHERE email = ? AND password = ?
      `;
      db.query(sqlFormateur, [email, password], (err, results) => {
        if (err) return reject(err);
        if (results.length > 0) return resolve({ 
          ...results[0], 
          role: 'formateur',
          fullName: results[0].name // Keep both name and fullName for compatibility
        });

        // Check coordinateurs table - include ALL fields
        const sqlCoord = `
          SELECT 
            user_id AS id, 
            full_name AS name, 
            email, 
            password, 
            fonction,
            cin, 
            rib, 
            banque AS bank,
            status,
            createdAt
          FROM coordinateurs 
          WHERE email = ? AND password = ?
        `;
        db.query(sqlCoord, [email, password], (err, results) => {
          if (err) return reject(err);
          if (results.length > 0) return resolve({ 
            ...results[0], 
            role: 'coordinateur',
            fullName: results[0].name // Keep both name and fullName for compatibility
          });

          // Check comptables table - include ALL fields
          const sqlComp = `
            SELECT 
              user_id AS id, 
              fullName AS name, 
              email, 
              password,
              status
            FROM comptables 
            WHERE email = ? AND password = ?
          `;
          db.query(sqlComp, [email, password], (err, results) => {
            if (err) return reject(err);
            if (results.length > 0) return resolve({ 
              ...results[0], 
              role: 'comptable',
              fullName: results[0].name // Keep both name and fullName for compatibility
            });

            // No user found anywhere
            resolve(null);
          });
        });
      });
    });
  });
};

// Creating a new account
exports.registerUser = async (name, email, password) => {
  return new Promise((resolve, reject) => {

    // Check if the email format is valid
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return reject(new Error("Invalid email address"));
    }

    // Check if the password has at least 6 characters
    if (password.length < 6) {
      return reject(new Error("Password must contain at least 6 characters"));
    }

    // Check if the email already exists before creating a new account
    const checkSql = 'SELECT * FROM users WHERE email = ?';
    db.query(checkSql, [email], (err, results) => {
      if (err) return reject(err);
      if (results.length > 0) {
        return reject(new Error('This email is already in use'));
      }

      // Insert the new user into the database with the default role 'user'
      const defaultRole = 'user';
      const insertSql = 'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)';
      db.query(insertSql, [name, email, password, defaultRole], (err, result) => {
        if (err) return reject(err);
        resolve({ id: result.insertId, name, email, role: defaultRole });
      });
    });
  });
};