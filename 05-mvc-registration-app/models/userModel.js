const db = require('../config/db');
// User model object
const User = {
  create: (data, callback) => {
    const sql = 'INSERT INTO users (first_name, last_name, email, gender, job_title) VALUES (?, ?, ?, ?, ?)';
    db.query(sql, [data.first_name, data.last_name, data.email, data.gender, data.job_title], callback);
  },
  
  getByEmail: (email, callback) => {
    db.query('SELECT * FROM users WHERE email = ?', [email], callback);
  }
};

module.exports = User;
