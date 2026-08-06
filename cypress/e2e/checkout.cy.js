import InventoryPage from '../pages/InventoryPage';
import CartPage from '../pages/CartPage';
import CheckoutPage from '../pages/CheckoutPage';

const BACKPACK = 'sauce-labs-backpack';

describe('Checkout', () => {
  let testData;

  before(() => {
    cy.fixture('testData').then((data) => { testData = data; });
  });

  beforeEach(() => {
    cy.login('standard_user', 'secret_sauce');
    InventoryPage.addItemToCart(BACKPACK);
    InventoryPage.goToCart();
  });

  // ── Functional ──────────────────────────────────────────────────────────────

  it('TC-012 | should navigate to checkout step 1 from cart', () => {
    CartPage.clickCheckout();
    CheckoutPage.assertOnStepOne();
  });

  it('TC-013 | should complete full checkout flow', () => {
    CartPage.clickCheckout();
    CheckoutPage.fillShippingInfo(
      testData.checkoutInfo.firstName,
      testData.checkoutInfo.lastName,
      testData.checkoutInfo.postalCode
    );
    CheckoutPage.clickContinue();
    CheckoutPage.assertOnStepTwo();
    CheckoutPage.overviewItems.should('have.length', 1);
    CheckoutPage.subtotalLabel.should('contain.text', '$29.99');
    CheckoutPage.clickFinish();
    CheckoutPage.assertOnConfirmationPage();
    CheckoutPage.assertOrderConfirmed();
  });

  it('TC-014 | should show correct item on checkout overview', () => {
    CartPage.clickCheckout();
    CheckoutPage.fillShippingInfo(
      testData.checkoutInfo.firstName,
      testData.checkoutInfo.lastName,
      testData.checkoutInfo.postalCode
    );
    CheckoutPage.clickContinue();
    CheckoutPage.assertOnStepTwo();
    CheckoutPage.overviewItems.should('contain.text', 'Sauce Labs Backpack');
    CheckoutPage.subtotalLabel.should('contain.text', '$29.99');
  });

  it('TC-015 | should return to inventory after completing order', () => {
    CartPage.clickCheckout();
    CheckoutPage.fillShippingInfo(
      testData.checkoutInfo.firstName,
      testData.checkoutInfo.lastName,
      testData.checkoutInfo.postalCode
    );
    CheckoutPage.clickContinue();
    CheckoutPage.clickFinish();
    CheckoutPage.assertOrderConfirmed();
    CheckoutPage.clickBackHome();
    InventoryPage.assertOnInventoryPage();
    InventoryPage.assertCartBadgeNotVisible();
  });

  // ── Negative ────────────────────────────────────────────────────────────────

  it('TC-016 | should show error when first name is missing', () => {
    CartPage.clickCheckout();
    CheckoutPage.fillShippingInfo(
      '',
      testData.checkoutInfo.lastName,
      testData.checkoutInfo.postalCode
    );
    CheckoutPage.clickContinue();
    CheckoutPage.assertErrorMessage(testData.errorMessages.missingFirstName);
    CheckoutPage.assertOnStepOne();
  });

  it('TC-017 | should show error when last name is missing', () => {
    CartPage.clickCheckout();
    CheckoutPage.fillShippingInfo(
      testData.checkoutInfo.firstName,
      '',
      testData.checkoutInfo.postalCode
    );
    CheckoutPage.clickContinue();
    CheckoutPage.assertErrorMessage(testData.errorMessages.missingLastName);
  });

  it('TC-018 | should show error when postal code is missing', () => {
    CartPage.clickCheckout();
    CheckoutPage.fillShippingInfo(
      testData.checkoutInfo.firstName,
      testData.checkoutInfo.lastName,
      ''
    );
    CheckoutPage.clickContinue();
    CheckoutPage.assertErrorMessage(testData.errorMessages.missingPostalCode);
  });

  it('TC-019 | should cancel from step 1 and return to cart', () => {
    CartPage.clickCheckout();
    CheckoutPage.clickCancel();
    CartPage.assertOnCartPage();
  });

  it('TC-020 | should cancel from step 2 and return to inventory', () => {
    CartPage.clickCheckout();
    CheckoutPage.fillShippingInfo(
      testData.checkoutInfo.firstName,
      testData.checkoutInfo.lastName,
      testData.checkoutInfo.postalCode
    );
    CheckoutPage.clickContinue();
    CheckoutPage.assertOnStepTwo();
    cy.get('[data-test="cancel"]').click();
    InventoryPage.assertOnInventoryPage();
  });

});