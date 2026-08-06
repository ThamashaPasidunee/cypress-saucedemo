import LoginPage from '../pages/LoginPage';
import InventoryPage from '../pages/InventoryPage';

describe('Login', () => {
  let testData;

  before(() => {
    cy.fixture('testData').then((data) => { testData = data; });
  });

  beforeEach(() => { LoginPage.visit(); });

  // ── Functional ──────────────────────────────────────────────────────────────

  it('TC-001 | should login successfully with valid credentials', () => {
    LoginPage.login(testData.validUser.username, testData.validUser.password);
    InventoryPage.assertOnInventoryPage();
  });

  it('TC-002 | should display logo and form elements on login page', () => {
    LoginPage.loginLogo.should('be.visible');
    LoginPage.usernameInput.should('be.visible');
    LoginPage.passwordInput.should('be.visible');
    LoginPage.loginButton.should('be.visible');
  });

  // ── Negative ────────────────────────────────────────────────────────────────

  it('TC-003 | should show error for invalid credentials', () => {
    LoginPage.login(testData.invalidUser.username, testData.invalidUser.password);
    LoginPage.assertErrorMessage(testData.errorMessages.invalidCredentials);
  });

  it('TC-004 | should show error for locked out user', () => {
    LoginPage.login(testData.lockedUser.username, testData.lockedUser.password);
    LoginPage.assertErrorMessage(testData.errorMessages.lockedOut);
  });

  it('TC-005 | should show error when username is empty', () => {
    cy.get('[data-test="password"]').type(testData.validUser.password);
    LoginPage.loginButton.click();
    LoginPage.assertErrorMessage(testData.errorMessages.missingUsername);
  });

  it('TC-006 | should show error when password is empty', () => {
    cy.get('[data-test="username"]').type(testData.validUser.username);
    LoginPage.loginButton.click();
    LoginPage.assertErrorMessage(testData.errorMessages.missingPassword);
  });

  it('TC-007 | should show error when both fields are empty', () => {
    LoginPage.loginButton.click();
    LoginPage.assertErrorMessage(testData.errorMessages.missingUsername);
  });

  it('TC-008 | should clear error message when X icon is clicked', () => {
    LoginPage.login(testData.invalidUser.username, testData.invalidUser.password);
    LoginPage.errorMessage.should('be.visible');
    LoginPage.errorIcon.click();
    LoginPage.errorMessage.should('not.exist');
  });

  it('TC-009 | should remain on login page after failed login', () => {
    LoginPage.login(testData.invalidUser.username, testData.invalidUser.password);
    cy.url().should('eq', Cypress.config('baseUrl') + '/');
  });

  // ── Security ─────────────────────────────────────────────────────────────────

  it('TC-010 | should block SQL injection attempt in username field', () => {
    LoginPage.login("' OR '1'='1", testData.validUser.password);
    LoginPage.assertErrorMessage(testData.errorMessages.invalidCredentials);
    cy.url().should('not.include', '/inventory.html');
  });

  it('TC-011 | should block XSS payload in username field', () => {
    LoginPage.login('<script>alert("xss")</script>', testData.validUser.password);
    LoginPage.assertErrorMessage(testData.errorMessages.invalidCredentials);
    cy.url().should('not.include', '/inventory.html');
  });

});