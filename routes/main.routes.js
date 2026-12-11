const express = require('express');
const mainController = require('../controllers/main.controller');

const router = express.Router();

router.get('/', mainController.renderHome);
router.get('/api/status', mainController.getStatus);

module.exports = router;
