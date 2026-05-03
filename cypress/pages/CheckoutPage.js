class CheckoutPage {
  get firstNameInput()     { return cy.get('[data-test="firstName"]'); }
  get lastNameInput()      { return cy.get('[data-test="lastName"]'); }
  get postalCodeInput()    { return cy.get('[data-test="postalCode"]'); }
  get continueButton()     { return cy.get('[data-test="continue"]'); }
  get cancelButton()       { return cy.get('[data-test="cancel"]'); }
  get errorMessage()       { return cy.get('[data-test="error"]'); }
  get finishButton()       { return cy.get('[data-test="finish"]'); }
  get overviewItems()      { return cy.get('.cart_item'); }
  get subtotalLabel()      { return cy.get('.summary_subtotal_label'); }
  get totalLabel()         { return cy.get('.summary_total_label'); }
  get confirmationHeader() { return cy.get('.complete-header'); }
  get backHomeButton()     { return cy.get('[data-test="back-to-products"]'); }

fillShippingInfo(firstName, lastName, postalCode) {
  if (firstName) cy.get('[data-test="firstName"]').type(firstName);
  if (lastName)  cy.get('[data-test="lastName"]').type(lastName);
  if (postalCode) cy.get('[data-test="postalCode"]').type(postalCode);
}

  clickContinue() { this.continueButton.click(); }
  clickCancel()   { this.cancelButton.click(); }
  clickFinish()   { this.finishButton.click(); }
  clickBackHome() { this.backHomeButton.click(); }

  assertOnStepOne()  { cy.url().should('include', '/checkout-step-one.html'); }
  assertOnStepTwo()  { cy.url().should('include', '/checkout-step-two.html'); }

  assertOnConfirmationPage() {
    cy.url().should('include', '/checkout-complete.html');
  }

  assertOrderConfirmed() {
    this.confirmationHeader.should('be.visible').and('have.text', 'Thank you for your order!');
  }

  assertErrorMessage(expectedText) {
    this.errorMessage.should('be.visible').and('contain.text', expectedText);
  }
}

export default new CheckoutPage();