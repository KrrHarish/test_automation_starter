// API tests alongside Selenium — Selenium has no HTTP client, so axios + Mocha/Chai is the usual pairing.
const axios = require('axios');
const { expect } = require('chai');

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
  validateStatus: () => true, // don't throw on 4xx/5xx — assert status ourselves
});

describe('JSONPlaceholder API (axios)', function () {
  it('GET /posts/1', async function () {
    const res = await api.get('/posts/1');
    expect(res.status).to.equal(200);
    expect(res.data).to.include({ id: 1, userId: 1 });
  });

  it('POST /posts', async function () {
    const payload = { title: 'QA automation', body: 'Created by axios', userId: 7 };
    const res = await api.post('/posts', payload);
    expect(res.status).to.equal(201);
    expect(res.data).to.include(payload);
    expect(res.data).to.have.property('id');
  });

  it('GET unknown resource returns 404', async function () {
    const res = await api.get('/posts/999999');
    expect(res.status).to.equal(404);
  });
});
