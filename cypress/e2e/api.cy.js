// Cypress API tests with cy.request (no page is opened).
describe('JSONPlaceholder API (Cypress)', () => {
  it('GET /posts/1 returns a post', () => {
    cy.api('GET', '/posts/1').then((res) => {
      expect(res.status).to.eq(200);
      expect(res.headers['content-type']).to.include('application/json');
      expect(res.body).to.include({ id: 1, userId: 1 });
    });
  });

  it('GET /posts with query params', () => {
    cy.request({ url: `${Cypress.env('apiUrl')}/posts`, qs: { userId: 1 } })
      .its('body')
      .should('have.length.greaterThan', 0)
      .each((post) => expect(post.userId).to.eq(1));
  });

  it('POST /posts creates a resource (payload from fixture)', () => {
    cy.fixture('post.json').then((payload) => {
      cy.api('POST', '/posts', payload).then((res) => {
        expect(res.status).to.eq(201);
        expect(res.body).to.include(payload);
        expect(res.body).to.have.property('id');
      });
    });
  });

  it('PUT and DELETE /posts/1', () => {
    cy.api('PUT', '/posts/1', { id: 1, title: 'updated', body: 'updated body', userId: 1 })
      .its('body.title')
      .should('eq', 'updated');

    cy.api('DELETE', '/posts/1').its('status').should('eq', 200);
  });

  it('GET unknown resource returns 404', () => {
    cy.api('GET', '/posts/999999').its('status').should('eq', 404);
  });
});
