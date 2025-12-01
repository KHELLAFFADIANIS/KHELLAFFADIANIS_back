const express = require('express');
const router = express.Router();
const controller = require('../controllers/analyticsController');

router.post('/track', controller.track);
router.get('/stats', controller.stats);

module.exports = router;
