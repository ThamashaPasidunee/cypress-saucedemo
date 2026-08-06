import InventoryPage from '../pages/InventoryPage';

describe('Inventory', () => {

  beforeEach(() => {
    cy.login('standard_user', 'secret_sauce');
  });

  // ── Functional ──────────────────────────────────────────────────────────────

  it('TC-028 | should display 6 products on inventory page', () => {
    InventoryPage.assertItemCount(6);
  });

  it('TC-029 | should sort products A to Z by default', () => {
    cy.get('.product_sort_container').should('have.value', 'az');
    InventoryPage.productName(0).should('have.text', 'Sauce Labs Backpack');
  });

  it('TC-030 | should sort products Z to A', () => {
    InventoryPage.sortBy('za');
    InventoryPage.productName(0).should('have.text', 'Test.allTheThings() T-Shirt (Red)');
  });

  it('TC-031 | should sort products price low to high', () => {
    InventoryPage.sortBy('lohi');
    InventoryPage.productPrice(0).then(($el) => {
      const first = parseFloat($el.text().replace('$', ''));
      InventoryPage.productPrice(1).then(($el2) => {
        const second = parseFloat($el2.text().replace('$', ''));
        expect(first).to.be.lte(second);
      });
    });
  });

  it('TC-032 | should sort products price high to low', () => {
    InventoryPage.sortBy('hilo');
    InventoryPage.productPrice(0).then(($el) => {
      const first = parseFloat($el.text().replace('$', ''));
      InventoryPage.productPrice(1).then(($el2) => {
        const second = parseFloat($el2.text().replace('$', ''));
        expect(first).to.be.gte(second);
      });
    });
  });

  it('TC-033 | should navigate to product detail page on click', () => {
    InventoryPage.productName(0).click();
    cy.url().should('include', '/inventory-item.html');
    cy.get('.inventory_details_name').should('be.visible');
  });

  it('TC-034 | should return to inventory from product detail page', () => {
    InventoryPage.productName(0).click();
    cy.get('[data-test="back-to-products"]').click();
    InventoryPage.assertOnInventoryPage();
  });

  it('TC-035 | all products should have image name price and button', () => {
    cy.get('.inventory_item').each(($item) => {
      cy.wrap($item).find('img').should('have.attr', 'src').and('not.be.empty');
      cy.wrap($item).find('.inventory_item_name').should('not.be.empty');
      cy.wrap($item).find('.inventory_item_price').should('not.be.empty');
      cy.wrap($item).find('button').should('be.visible');
    });
  });

});