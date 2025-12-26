const express = require('express');
const router = express.Router();
const formateursController = require('../controllers/formateursController');

// Existing routes
router.get('/', formateursController.getFormateurs);
router.post('/', formateursController.createFormateur);
router.delete('/:id', formateursController.deleteFormateur);

// New routes for settings functionality
router.get('/:id', formateursController.getFormateurProfile); // Get formateur profile
router.put('/:id', formateursController.updateFormateur); // Update formateur profile
router.put('/:id/password', formateursController.updateFormateurPassword); // Update password

module.exports = router;