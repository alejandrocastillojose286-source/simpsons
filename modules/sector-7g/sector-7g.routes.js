const express = require('express');
const sector7gController = require('./sector-7g.controller');

const router = express.Router();

router.get('/', sector7gController.render);

module.exports = router;
