import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { server } from './server.js';

let baseUrl;

describe('Study Space Finder API', () => {
  before(async () => {
    await new Promise((resolve) => server.listen(0, resolve));
    baseUrl = `http://localhost:${server.address().port}`;
  });

  after(() => server.close());

  it('GET / returns API info', async () => {
    const res = await fetch(`${baseUrl}/`);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), {
      message: 'Study Space Finder API',
      endpoints: ['/places'],
    });
  });

  it('GET /places returns places from dataset', async () => {
    const res = await fetch(`${baseUrl}/places`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type'), /application\/json/);

    const body = await res.json();
    assert.equal(body.total, 10);
    assert.equal(body.data.length, 10);
    assert.equal(body.data[0].name, 'Study Corner');
  });

  it('GET /unknown returns 404', async () => {
    const res = await fetch(`${baseUrl}/unknown`);
    assert.equal(res.status, 404);
    assert.deepEqual(await res.json(), { error: 'Not Found' });
  });
});
