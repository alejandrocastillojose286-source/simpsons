const status = Object.freeze({
  application: 'Springfield Hub',
  location: '742 Evergreen Terrace',
  seasons: 36,
  sections: ['archivo', 'sector-7g'],
});

function getStatus() {
  return { ...status, state: 'online' };
}

module.exports = { getStatus };
