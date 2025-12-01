const express = require('express');
const router = express.Router();
const controller = require('../controllers/cvController');

router.post('/download', controller.download);

module.exports = router;
