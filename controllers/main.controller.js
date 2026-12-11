const path = require('node:path');
const mainService = require('../services/main.service');

function renderHome(_req, res) {
  res.sendFile(path.join(__dirname, '..', 'views', 'index.html'));
}

async function getStatus(_req, res, next) {
  try {
    res.json(await mainService.getStatus());
  } catch (error) {
    next(error);
  }
}

module.exports = { renderHome, getStatus };
