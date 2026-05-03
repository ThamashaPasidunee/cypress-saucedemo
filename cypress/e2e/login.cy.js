import LoginPage from '../pages/LoginPage';
import InventoryPage from '../pages/InventoryPage';

describe('Login', () => {
  let testData;

  before(() => {
    cy.fixture('testData').then((data) => { testData = data; });
  });

  beforeEach(() => { LoginPage.visit(); });

  it('TC-001 | should login successfully with valid credentials', () => {
    LoginPage.login(testData.validUser.username, testData.validUser.password);
    InventoryPage.assertOnInventoryPage();
  });

  it('TC-002 | should show error for invalid credentials', () => {
    LoginPage.login(testData.invalidUser.username, testData.invalidUser.password);
    LoginPage.assertErrorMessage(testData.errorMessages.invalidCredentials);
  });
});