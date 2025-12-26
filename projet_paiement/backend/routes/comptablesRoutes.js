const express = require('express');
const router = express.Router();
const comptablesController = require('../controllers/comptablesController');

// Existing routes
router.get('/', comptablesController.getComptables);
router.delete('/:id', comptablesController.deleteComptable);
router.put('/:id/status', comptablesController.toggleStatus);

// New routes for settings functionality
router.get('/:id', comptablesController.getComptableProfile); // Get comptable profile
router.put('/:id', comptablesController.updateComptable); // Update comptable profile
router.put('/:id/password', comptablesController.updateComptablePassword); // Update password

module.exports = router;