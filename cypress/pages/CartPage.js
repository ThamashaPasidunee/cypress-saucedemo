class CartPage {
  get pageTitle()              { return cy.get('.title'); }
  get cartItems()              { return cy.get('.cart_item'); }
  get checkoutButton()         { return cy.get('[data-test="checkout"]'); }
  get continueShoppingButton() { return cy.get('[data-test="continue-shopping"]'); }

  itemName(index = 0)     { return cy.get('.inventory_item_name').eq(index); }
  itemQuantity(index = 0) { return cy.get('.cart_quantity').eq(index); }

  removeItem(productSlug) {
    cy.get(`[data-test="remove-${productSlug}"]`).click();
  }

  clickCheckout()         { this.checkoutButton.click(); }
  clickContinueShopping() { this.continueShoppingButton.click(); }

  assertOnCartPage() {
    cy.url().should('include', '/cart.html');
    this.pageTitle.should('have.text', 'Your Cart');
  }

  assertCartHasItems(expectedCount) {
    this.cartItems.should('have.length', expectedCount);
  }

  assertCartIsEmpty()           { this.cartItems.should('not.exist'); }
  assertItemInCart(productName) { this.cartItems.should('contain.text', productName); }
}

export default new CartPage();