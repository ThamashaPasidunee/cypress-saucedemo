class InventoryPage {
  get pageTitle()      { return cy.get('.title'); }
  get inventoryItems() { return cy.get('.inventory_item'); }
  get cartBadge()      { return cy.get('.shopping_cart_badge'); }
  get cartLink()       { return cy.get('.shopping_cart_link'); }
  get sortDropdown()   { return cy.get('.product_sort_container'); }
  get burgerMenu()     { return cy.get('#react-burger-menu-btn'); }
  get logoutLink()     { return cy.get('#logout_sidebar_link'); }

  addItemToCart(productSlug) {
    cy.get(`[data-test="add-to-cart-${productSlug}"]`).click();
  }

  removeItemFromCart(productSlug) {
    cy.get(`[data-test="remove-${productSlug}"]`).click();
  }

  goToCart() { this.cartLink.click(); }

  sortBy(value) { this.sortDropdown.select(value); }

  logout() {
    this.burgerMenu.click();
    this.logoutLink.click();
  }

  productName(index = 0)  { return cy.get('.inventory_item_name').eq(index); }
  productPrice(index = 0) { return cy.get('.inventory_item_price').eq(index); }

  assertOnInventoryPage() {
    cy.url().should('include', '/inventory.html');
    this.pageTitle.should('have.text', 'Products');
  }

  assertCartBadgeCount(expectedCount) {
    this.cartBadge.should('have.text', String(expectedCount));
  }

  assertCartBadgeNotVisible() {
    cy.get('.shopping_cart_badge').should('not.exist');
  }

  assertItemCount(expectedCount) {
    this.inventoryItems.should('have.length', expectedCount);
  }
}

export default new InventoryPage();