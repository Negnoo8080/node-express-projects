const path = require('path');
const User = require('../models/userModel');

// Show registration page
exports.showRegisterPage = (req, res) => {
  res.sendFile(path.join(__dirname, '../views/register.html'));
};

exports.registerUser = (req, res) => {
  const { first_name, last_name, email, gender, job_title } = req.body;

  if (!first_name || !email) {
    return res.send('❌ Please fill in all required fields.');
  }

  const newUser = { first_name, last_name, email, gender, job_title };

  User.create(newUser, (err, result) => {
    if (err) throw err;
    res.redirect(`/home?name=${first_name}`);
  });
};

exports.showHomePage = (req, res) => {
  res.sendFile(path.join(__dirname, '../views/home.html'));
};
