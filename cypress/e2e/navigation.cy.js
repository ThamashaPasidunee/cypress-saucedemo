import InventoryPage from '../pages/InventoryPage';
import LoginPage from '../pages/LoginPage';

describe('Navigation', () => {

  beforeEach(() => {
    cy.login('standard_user', 'secret_sauce');
  });

  // ── Functional ──────────────────────────────────────────────────────────────

  it('TC-036 | should logout successfully', () => {
    InventoryPage.logout();
    cy.url().should('eq', Cypress.config('baseUrl') + '/');
    LoginPage.loginLogo.should('be.visible');
  });

  it('TC-037 | should not access inventory page after logout', () => {
  InventoryPage.logout();
  cy.visit('/inventory.html', { failOnStatusCode: false });
  cy.url().should('eq', Cypress.config('baseUrl') + '/');
});

  it('TC-038 | should open and close burger menu', () => {
    cy.get('#react-burger-menu-btn').click();
    cy.get('.bm-menu-wrap').should('be.visible');
    cy.get('#react-burger-cross-btn').click();
    cy.get('.bm-menu-wrap').should('not.be.visible');
  });

  it('TC-039 | should navigate to cart page from header', () => {
    InventoryPage.goToCart();
    cy.url().should('include', '/cart.html');
  });

  it('TC-040 | should navigate back to inventory from cart', () => {
    InventoryPage.goToCart();
    cy.go('back');
    InventoryPage.assertOnInventoryPage();
  });

  it('TC-041 | header should be visible on all main pages', () => {
    // Inventory page
    cy.get('.primary_header').should('be.visible');

    // Cart page
    InventoryPage.goToCart();
    cy.get('.primary_header').should('be.visible');
  });

  it('TC-042 | cart badge should persist when navigating between pages', () => {
    InventoryPage.addItemToCart('sauce-labs-backpack');
    InventoryPage.assertCartBadgeCount(1);
    InventoryPage.goToCart();
    cy.get('.shopping_cart_badge').should('have.text', '1');
    cy.go('back');
    InventoryPage.assertCartBadgeCount(1);
  });

});