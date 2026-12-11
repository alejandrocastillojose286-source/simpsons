const path = require('node:path');

function render(_req, res) {
  res.sendFile(path.join(__dirname, 'sector-7g.view.html'));
}

module.exports = { render };
