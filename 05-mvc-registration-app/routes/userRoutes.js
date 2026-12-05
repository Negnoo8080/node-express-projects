const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// User registration routes
router.get('/', userController.showRegisterPage);
router.post('/register', userController.registerUser);
router.get('/home', userController.showHomePage);

module.exports = router;
