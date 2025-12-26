const express = require('express');
const router = express.Router();
const controller = require('../controllers/coordinateursController');

router.get('/', controller.getCoordinateurs);
router.post('/', controller.createCoordinateur);
router.delete('/:id', controller.deleteCoordinateur);
router.get('/:id', controller.getCoordinateurProfile);
router.put('/:id', controller.updateCoordinateur);
router.put('/:id/password', controller.updateCoordinateurPassword);

module.exports = router;
