const mysql = require('mysql2');

// Create connection pool
const db = mysql.createPool({
  host: 'localhost', 
  user: 'root',       
  password: '',      
  database: 'paiement',
});

// Test the connection
db.getConnection((err, connection) => {
  if (err) {
    console.error('Database connection failed :', err);
  } else {
    console.log('Connected to MySQL Database ! ');
    connection.release();
  }
});

module.exports = db;