// Cypress UI tests — run in Chrome with: npm run cy:chrome
describe('SauceDemo login (Cypress)', () => {
  it('valid user can log in and add an item to cart', () => {
    cy.login('standard_user');

    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('.shopping_cart_badge').should('have.text', '1');
  });

  it('locked-out user sees an error', () => {
    cy.login('locked_out_user');
    cy.get('[data-test="error"]').should('contain.text', 'locked out');
  });

  it('intercepts network traffic on the inventory page', () => {
    // Spy on any image request and confirm the page loads product images.
    cy.intercept('GET', '**/static/media/**').as('images');
    cy.login('standard_user');
    cy.wait('@images').its('response.statusCode').should('be.oneOf', [200, 304]);
  });

  ['standard_user', 'performance_glitch_user'].forEach((user) => {
    it(`login works for ${user}`, () => {
      cy.login(user);
      cy.url({ timeout: 15000 }).should('include', '/inventory.html');
    });
  });
});
