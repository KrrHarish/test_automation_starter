// Step definitions for api.feature — uses Playwright's `request` fixture (no browser).
const { expect } = require('@playwright/test');
const { When, Then } = require('./fixtures');

async function store(ctx, response) {
  ctx.response = response;
  const text = await response.text();
  try {
    ctx.body = text ? JSON.parse(text) : null;
  } catch {
    ctx.body = text;
  }
}

// --- Requests ---

When('I send a GET request to {string}', async ({ request, apiContext }, path) => {
  apiContext.response = await request.get(path);
  apiContext.body = await apiContext.response.json();
});

When(
  'I send a GET request to {string} with query params:',
  async ({ request, apiContext }, path, dataTable) => {
    // Two-column table: | key | value |
    const params = dataTable.rowsHash();
    await store(apiContext, await request.get(path, { params }));
  },
);

When('I send a POST request to {string} with body:', async ({ request, apiContext }, path, body) => {
  apiContext.requestBody = JSON.parse(body);
  apiContext.response = await request.post(path, { data: apiContext.requestBody });
  apiContext.body = await apiContext.response.json();
});

When('I send a PUT request to {string} with body:', async ({ request, apiContext }, path, body) => {
  apiContext.requestBody = JSON.parse(body);
  apiContext.response = await request.put(path, { data: apiContext.requestBody });
  apiContext.body = await apiContext.response.json();
});

When('I send a DELETE request to {string}', async ({ request, apiContext }, path) => {
  apiContext.response = await request.delete(path);
});

When('I send a DELETE request to {string}', async ({ request, apiContext }, path) => {
  await store(apiContext, await request.delete(path));
});

// --- Assertions ---

Then('the response status should be {int}', async ({ apiContext }, status) => {
  expect(apiContext.response.status()).toBe(status);
});

Then(
  'the response header {string} should contain {string}',
  async ({ apiContext }, header, value) => {
    expect(apiContext.response.headers()[header.toLowerCase()]).toContain(value);
  },
);

Then('the response body should contain:', async ({ apiContext }, dataTable) => {
  // Table with header row: | field | value |
  for (const { field, value } of dataTable.hashes()) {
    const actual = apiContext.body[field];
    expect(String(actual)).toBe(value);
  }
});

Then('the response body should match the request body', async ({ apiContext }) => {
  expect(apiContext.body).toMatchObject(apiContext.requestBody);
});

Then('the response body should have field {string}', async ({ apiContext }, field) => {
  expect(apiContext.body).toHaveProperty(field);
});

Then('the response field {string} should be {string}', async ({ apiContext }, field, value) => {
  expect(String(apiContext.body[field])).toBe(value);
});

Then(
  'every item in the response should have {string} equal to {int}',
  async ({ apiContext }, field, value) => {
    expect(Array.isArray(apiContext.body)).toBeTruthy();
    expect(apiContext.body.length).toBeGreaterThan(0);
    for (const item of apiContext.body) expect(item[field]).toBe(value);
  },
);




const { expect } = require('@playwright/test');
const { createBdd } = require('playwright-bdd');

const { When, Then } = createBdd();   // no custom test passed in

let response;
let body;

When('I send a GET request to {string}', async ({ request }, path) => {
  response = await request.get(path);
  body = await response.json();
});

When('I send a POST request to {string} with body:', async ({ request }, path, data) => {
  response = await request.post(path, { data: JSON.parse(data) });
  body = await response.json();
});

When('I send a DELETE request to {string}', async ({ request }, path) => {
  response = await request.delete(path);
});

Then('the response status should be {int}', async ({}, status) => {
  expect(response.status()).toBe(status);
});

Then('the response field {string} should be {string}', async ({}, field, value) => {
  expect(String(body[field])).toBe(value);
});