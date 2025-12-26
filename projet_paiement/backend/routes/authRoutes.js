const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Login route
router.post('/login', authController.login);
// Endpoint Mt3 Register
router.post('/register', authController.register);

module.exports = router;