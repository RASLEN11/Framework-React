const express = require('express');
const router = express.Router();
const usersController = require('../controllers/usersController');

router.get('/', usersController.getUsers);
router.put('/:id', usersController.updateProfile);          // Update profile
router.put('/:id/password', usersController.updatePassword); // Update password
router.put('/:id/role', usersController.updateRole);
router.delete('/:id', usersController.deleteUser);

module.exports = router;