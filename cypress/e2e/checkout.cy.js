import InventoryPage from '../pages/InventoryPage';
import CartPage from '../pages/CartPage';
import CheckoutPage from '../pages/CheckoutPage';

const BACKPACK = 'sauce-labs-backpack';

describe('Cart and Checkout', () => {
  let testData;

  before(() => {
    cy.fixture('testData').then((data) => { testData = data; });
  });

  beforeEach(() => {
    cy.login('standard_user', 'secret_sauce');
  });

  it('TC-003 | should add product to cart and verify it appears', () => {
    InventoryPage.addItemToCart(BACKPACK);
    InventoryPage.assertCartBadgeCount(1);
    InventoryPage.goToCart();
    CartPage.assertOnCartPage();
    CartPage.assertCartHasItems(1);
    CartPage.assertItemInCart('Sauce Labs Backpack');
  });

  it('TC-004 | should complete full checkout flow', () => {
    InventoryPage.addItemToCart(BACKPACK);
    InventoryPage.goToCart();
    CartPage.clickCheckout();
    CheckoutPage.fillShippingInfo(
      testData.checkoutInfo.firstName,
      testData.checkoutInfo.lastName,
      testData.checkoutInfo.postalCode
    );
    CheckoutPage.clickContinue();
    CheckoutPage.assertOnStepTwo();
    CheckoutPage.clickFinish();
    CheckoutPage.assertOnConfirmationPage();
    CheckoutPage.assertOrderConfirmed();
  });
});