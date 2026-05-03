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
- login.cy.js — 2 tests (valid login, invalid login)
- checkout.cy.js — 2 tests (add to cart, full checkout flow)

## Author
Thamasha Pasidunee