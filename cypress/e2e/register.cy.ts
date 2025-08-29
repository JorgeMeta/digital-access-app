/// <reference types="cypress" />

// @ts-ignore
describe('Register Page', () => {
  // @ts-ignore
  it('should find any element from the HTML', () => {
    cy.visit('/register');
    cy.get('h2').should('contain.text', 'Crie sua conta');
  });
});
