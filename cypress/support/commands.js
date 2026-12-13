// Custom commands available as cy.<name>().

Cypress.Commands.add('login', (username, password = 'secret_sauce') => {
  cy.visit('/');
  cy.get('[data-test="username"]').type(username);
  cy.get('[data-test="password"]').type(password, { log: false });
  cy.get('[data-test="login-button"]').click();
});

// Wrapper around cy.request that prefixes the API base URL from config.
Cypress.Commands.add('api', (method, path, body) => {
  return cy.request({
    method,
    url: `${Cypress.env('apiUrl')}${path}`,
    body,
    failOnStatusCode: false, // assert status codes in the test instead
  });
});
