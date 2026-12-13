// CodeceptJS API tests using the REST + JSONResponse helpers.
Feature('JSONPlaceholder API @api');

Scenario('GET a single post', async ({ I }) => {
  await I.sendGetRequest('/posts/1');
  I.seeResponseCodeIs(200);
  I.seeResponseContainsKeys(['userId', 'id', 'title', 'body']);
  I.seeResponseContainsJson({ id: 1, userId: 1 });
});

Scenario('POST creates a post', async ({ I }) => {
  const payload = { title: 'QA automation', body: 'Created by CodeceptJS', userId: 7 };

  const res = await I.sendPostRequest('/posts', payload);

  I.seeResponseCodeIs(201);
  I.seeResponseContainsJson(payload);
  I.assertTrue(res.data.id !== undefined);   // raw axios response is also available
});

Scenario('Validate response with a callback', async ({ I }) => {
  await I.sendGetRequest('/users');
  I.seeResponseCodeIsSuccessful();
  I.seeResponseValidByCallback(({ data, expect }) => {
    expect(data).to.be.an('array').with.length.greaterThan(0);
    data.forEach((u) => expect(u.email).to.include('@'));
  });
});

Scenario('DELETE a post', async ({ I }) => {
  await I.sendDeleteRequest('/posts/1');
  I.seeResponseCodeIs(200);
});
