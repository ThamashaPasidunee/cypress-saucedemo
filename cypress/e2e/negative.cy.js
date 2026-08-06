import InventoryPage from '../pages/InventoryPage';
import CartPage from '../pages/CartPage';
import CheckoutPage from '../pages/CheckoutPage';
import LoginPage from '../pages/LoginPage';

describe('Negative Tests', () => {
  let testData;

  before(() => {
    cy.fixture('testData').then((data) => { testData = data; });
  });

  // ── Login Negative ───────────────────────────────────────────────────────────

  it('TC-043 | should not login with correct username wrong password', () => {
    LoginPage.visit();
    LoginPage.login(testData.validUser.username, 'wrongpassword');
    LoginPage.assertErrorMessage(testData.errorMessages.invalidCredentials);
  });

  it('TC-044 | should not login with correct password wrong username', () => {
    LoginPage.visit();
    LoginPage.login('wrongusername', testData.validUser.password);
    LoginPage.assertErrorMessage(testData.errorMessages.invalidCredentials);
  });

  it('TC-045 | should not login with locked out user', () => {
    LoginPage.visit();
    LoginPage.login(testData.lockedUser.username, testData.lockedUser.password);
    LoginPage.assertErrorMessage(testData.errorMessages.lockedOut);
    cy.url().should('not.include', '/inventory.html');
  });

  // ── Cart Negative ────────────────────────────────────────────────────────────

  it('TC-046 | should show empty cart when no items added', () => {
    cy.login('standard_user', 'secret_sauce');
    InventoryPage.goToCart();
    CartPage.assertOnCartPage();
    CartPage.assertCartIsEmpty();
  });

  it('TC-047 | cart should be empty after completing order', () => {
    cy.login('standard_user', 'secret_sauce');
    InventoryPage.addItemToCart('sauce-labs-backpack');
    InventoryPage.goToCart();
    CartPage.clickCheckout();
    CheckoutPage.fillShippingInfo(
      testData.checkoutInfo.firstName,
      testData.checkoutInfo.lastName,
      testData.checkoutInfo.postalCode
    );
    CheckoutPage.clickContinue();
    CheckoutPage.clickFinish();
    CheckoutPage.clickBackHome();
    InventoryPage.assertCartBadgeNotVisible();
  });

  // ── Checkout Negative ────────────────────────────────────────────────────────

  it('TC-048 | should block checkout with all fields empty', () => {
    cy.login('standard_user', 'secret_sauce');
    InventoryPage.addItemToCart('sauce-labs-backpack');
    InventoryPage.goToCart();
    CartPage.clickCheckout();
    CheckoutPage.clickContinue();
    CheckoutPage.assertErrorMessage(testData.errorMessages.missingFirstName);
  });

  it('TC-049 | should not proceed with only first name filled', () => {
    cy.login('standard_user', 'secret_sauce');
    InventoryPage.addItemToCart('sauce-labs-backpack');
    InventoryPage.goToCart();
    CartPage.clickCheckout();
    CheckoutPage.fillShippingInfo(
      testData.checkoutInfo.firstName, '', ''
    );
    CheckoutPage.clickContinue();
    CheckoutPage.assertErrorMessage(testData.errorMessages.missingLastName);
  });

  // ── Security Negative ────────────────────────────────────────────────────────

  it('TC-050 | should block SQL injection on login', () => {
    LoginPage.visit();
    LoginPage.login("' OR '1'='1", testData.validUser.password);
    LoginPage.assertErrorMessage(testData.errorMessages.invalidCredentials);
    cy.url().should('not.include', '/inventory.html');
  });

  it('TC-051 | should block XSS attack on login', () => {
    LoginPage.visit();
    LoginPage.login('<script>alert("xss")</script>', testData.validUser.password);
    LoginPage.assertErrorMessage(testData.errorMessages.invalidCredentials);
    cy.url().should('not.include', '/inventory.html');
  });

});