import { Given } from '@badeball/cypress-cucumber-preprocessor'

Given('the user is on the home page', () => {
  cy.visit('/');
});