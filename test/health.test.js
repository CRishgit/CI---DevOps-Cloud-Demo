const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { app } = require('../src/server');
const { version } = require('../package.json');

describe('DevOps Cloud Demo API', () => {
  let server;
  let baseUrl;

  before(async () => {
    await new Promise((resolve) => {
      server = app.listen(0, () => {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
    });
  });

  it('GET / responde correctamente con la página principal', async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();

    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type') || '', /text\/html/);
    assert.match(html, /DevOps Cloud Demo/);
  });

  it('GET /health devuelve HTTP 200 y estado ONLINE', async () => {
    const response = await fetch(`${baseUrl}/health`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.status, 'ONLINE');
    assert.equal(typeof body.uptime, 'number');
    assert.ok(Date.parse(body.timestamp));
  });

  it('GET /api/info devuelve los datos esperados de la aplicación', async () => {
    const response = await fetch(`${baseUrl}/api/info`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.name, 'DevOps Cloud Demo');
    assert.equal(body.status, 'ONLINE');
    assert.equal(body.version, version);
    assert.equal(body.environment, 'DEVELOPMENT');
    assert.equal(
      body.description,
      'Aplicación de demostración para implementar automatización CI/CD y despliegues en la nube'
    );
    assert.ok(Date.parse(body.serverTime));
  });
});
