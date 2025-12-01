const express = require('express');
const router = express.Router();
const controller = require('../controllers/projectController');
const { authMiddleware } = require('../middleware/authMiddleware');

router.get('/', controller.listProjects);
router.post('/', authMiddleware, controller.createProject);
router.put('/:id', authMiddleware, controller.updateProject);
router.delete('/:id', authMiddleware, controller.deleteProject);

module.exports = router;
