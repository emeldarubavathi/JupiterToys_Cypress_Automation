# Jupiter Toys – Cypress Automation Project

## Project overview
Automated functional testing of the Jupiter Toys shopping website using Cypress with Mocha-style test structure and Chai assertions.

**Application:** https://jupiter.cloud.planittesting.com/#/shop

## Technology stack
- Cypress 16.5.1
- JavaScript
- Mocha-style `describe()` and `it()` test structure
- Chai assertions (included with Cypress)
- Node.js 22.17.0
- Chrome 159

## Assignment coverage

| Assignment requirement | Coverage |
|---|---|
| Header functionality – navigation and header names | Covered |
| Add to cart – add more than one item, verify selected items and cart count | Covered |
| Remove functionality – remove items from cart | Covered |
| Empty cart option | Covered |
| Checkout – validation messages | Covered |
| Checkout – delivery details read from JSON fixture | Covered |
| Checkout – verify successful purchase | Covered |

## Test specifications

| Spec file | Tests |
|---|---:|
| `browser.cy.js` | 1 |
| `header.cy.js` | 4 |
| `addToCart.cy.js` | 1 |
| `removeCart.cy.js` | 1 |
| `emptyCart.cy.js` | 1 |
| `checkout.cy.js` | 2 |
| **Total** | **10** |

## Latest test execution result
- Spec files: 6
- Tests: 10
- Passed: 10
- Failed: 0
- Pending/skipped: 0
- Pass rate: 100%
- Browser: Chrome 159 (headless)
- Cypress: 16.5.1
- Node.js: 22.17.0
- Duration: approximately 26 seconds

Run all tests:

```bash
npx cypress run --browser chrome
```

Run only checkout tests:

```bash
npx cypress run --spec "cypress/e2e/checkout.cy.js" --browser chrome
```

## JSON fixture
Checkout delivery and payment test data is stored in `cypress/fixtures/customer.json` and loaded using `cy.fixture('customer')`.

## Project structure

```text
JupiterToys_Cypress_New/
├── cypress/
│   ├── e2e/
│   │   ├── addToCart.cy.js
│   │   ├── browser.cy.js
│   │   ├── checkout.cy.js
│   │   ├── emptyCart.cy.js
│   │   ├── header.cy.js
│   │   └── removeCart.cy.js
│   ├── fixtures/
│   │   └── customer.json
│   ├── support/
│   ├── videos/
│   └── screenshots/
├── backup/
│   └── inspection/
├── cypress.config.js
├── package.json
├── package-lock.json
├── README.md
└── JupiterToys_Cypress_Test_Execution_Report.docx
```

## Notes
- Selectors avoid valid application IDs, as required by the assignment.
- Cypress provides browser automation and uses Mocha-style test definitions.
- `node_modules/` is excluded from version control and the submission ZIP; install dependencies with `npm install`.
- Cypress execution videos are retained as evidence.
