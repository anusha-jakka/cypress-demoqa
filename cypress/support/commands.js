// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('scrollToElement', (locator) => {
    cy.get(locator).scrollIntoView();
});

Cypress.Commands.add('loginDemo', () => {
    cy.log('Custom reusable command');
});

Cypress.Commands.add('injectAxeCore', () => {
    cy.injectAxe();
});

Cypress.Commands.add('checkAccessibility', () => {
    cy.checkA11y();
});
Cypress.Commands.add('openLinkInSameTab', (locator) => {

    cy.get(locator)
      .invoke('removeAttr', 'target')
      .click();
});