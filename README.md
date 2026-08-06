# Cypress Saucedemo Test Suite

Automated E2E tests for https://www.saucedemo.com using Cypress 15 + JavaScript.

## Project Structure
- cypress/e2e — test spec files
- cypress/pages — page object classes
- cypress/support — custom commands
- cypress/fixtures — test data

## Setup
1. Install Node.js v18+ from nodejs.org
2. Run: npm install
3. Run all tests: npx cypress run
4. Open visual UI: npx cypress open

## Test Suites

| Spec File | Tests | Coverage |
|---|---|---|
| login.cy.js | 11 | Valid login, invalid login, locked user, empty fields, error clear, SQL injection, XSS |
| checkout.cy.js | 9 | Full checkout flow, field validations, cancel navigation |
| cart.cy.js | 7 | Add item, remove item, multiple items, cart badge, continue shopping |
| inventory.cy.js | 8 | Product count, sorting, product detail, image/price/button checks |
| navigation.cy.js | 7 | Logout, burger menu, header visibility, cart badge persistence |
| negative.cy.js | 9 | Invalid credentials, empty cart, security attacks |
| **Total** | **51** | |

## Tech Stack
- Cypress 15
- JavaScript
- Page Object Model
- Fixtures for test data
- Custom commands

## Author
Thamasha Pasidunee
