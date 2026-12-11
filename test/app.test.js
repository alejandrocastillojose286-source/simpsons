const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');
const app = require('../index');

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test('home route serves the interactive archive', async () => {
  const response = await fetch(baseUrl);
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(html, /Springfield Hub/);
  assert.match(html, /\/js\/app\.js/);
});

test('Sector 7G route serves the control panel', async () => {
  const response = await fetch(`${baseUrl}/sector-7g`);
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(html, /Panel de control de seguridad nuclear/);
});

test('status API returns the shared Springfield catalog metadata', async () => {
  const response = await fetch(`${baseUrl}/api/status`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.state, 'online');
  assert.equal(body.location, '742 Evergreen Terrace');
  assert.ok(body.sections.includes('sector-7g'));
});

test('local CSS, JavaScript, and photo assets are served', async () => {
  for (const asset of ['/css/app.css', '/js/app.js', '/img/donut.jpg', '/img/living-room.jpg', '/img/springfield.jpg']) {
    const response = await fetch(`${baseUrl}${asset}`);
    assert.equal(response.status, 200, `${asset} should be available`);
  }
});

test('unknown API routes return a JSON 404', async () => {
  const response = await fetch(`${baseUrl}/api/missing`);
  const body = await response.json();

  assert.equal(response.status, 404);
  assert.equal(body.error, 'Ruta no encontrada');
});
