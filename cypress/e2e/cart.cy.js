import InventoryPage from '../pages/InventoryPage';
import CartPage from '../pages/CartPage';

const BACKPACK = 'sauce-labs-backpack';
const BIKE = 'sauce-labs-bike-light';
const JACKET = 'sauce-labs-fleece-jacket';

describe('Shopping Cart', () => {

  beforeEach(() => {
    cy.login('standard_user', 'secret_sauce');
  });

  it('TC-021 | should show empty cart badge when no items added', () => {
    InventoryPage.assertCartBadgeNotVisible();
  });

  it('TC-022 | should add single item and update cart badge to 1', () => {
    InventoryPage.addItemToCart(BACKPACK);
    InventoryPage.assertCartBadgeCount(1);
  });

  it('TC-023 | should add multiple items and show correct badge count', () => {
    InventoryPage.addItemToCart(BACKPACK);
    InventoryPage.addItemToCart(BIKE);
    InventoryPage.addItemToCart(JACKET);
    InventoryPage.assertCartBadgeCount(3);
  });

  it('TC-024 | should remove item from cart and update badge', () => {
    InventoryPage.addItemToCart(BACKPACK);
    InventoryPage.assertCartBadgeCount(1);
    InventoryPage.removeItemFromCart(BACKPACK);
    InventoryPage.assertCartBadgeNotVisible();
  });

  it('TC-025 | should show correct item details in cart', () => {
    InventoryPage.addItemToCart(BACKPACK);
    InventoryPage.goToCart();
    CartPage.assertOnCartPage();
    CartPage.assertCartHasItems(1);
    CartPage.assertItemInCart('Sauce Labs Backpack');
    CartPage.itemQuantity(0).should('have.text', '1');
  });

  it('TC-026 | should remove item from cart page', () => {
    InventoryPage.addItemToCart(BACKPACK);
    InventoryPage.addItemToCart(BIKE);
    InventoryPage.goToCart();
    CartPage.assertCartHasItems(2);
    CartPage.removeItem(BACKPACK);
    CartPage.assertCartHasItems(1);
    CartPage.assertItemInCart('Sauce Labs Bike Light');
  });

  it('TC-027 | continue shopping button returns to inventory', () => {
    InventoryPage.addItemToCart(BACKPACK);
    InventoryPage.goToCart();
    CartPage.clickContinueShopping();
    InventoryPage.assertOnInventoryPage();
  });

});