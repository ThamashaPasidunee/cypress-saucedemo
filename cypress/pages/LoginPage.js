class LoginPage {
  get usernameInput()  { return cy.get('[data-test="username"]'); }
  get passwordInput()  { return cy.get('[data-test="password"]'); }
  get loginButton()    { return cy.get('[data-test="login-button"]'); }
  get errorMessage()   { return cy.get('[data-test="error"]'); }
  get errorIcon()      { return cy.get('.error-button'); }
  get loginLogo()      { return cy.get('.login_logo'); }

  visit() { cy.visit('/'); }

  login(username, password) {
    this.usernameInput.clear().type(username);
    this.passwordInput.clear().type(password);
    this.loginButton.click();
  }

  assertErrorMessage(expectedText) {
    this.errorMessage.should('be.visible').and('contain.text', expectedText);
  }

  assertOnLoginPage() {
    cy.url().should('eq', Cypress.config('baseUrl') + '/');
    this.loginLogo.should('be.visible');
  }
}

export default new LoginPage();