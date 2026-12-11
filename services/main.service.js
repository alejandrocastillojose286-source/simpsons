const mainModel = require('../models/main.model');

async function getStatus() {
  return mainModel.getStatus();
}

module.exports = { getStatus };
