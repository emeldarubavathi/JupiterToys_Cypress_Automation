# Jupiter Toys -- Cypress Automation Project

## Project overview

UI automation tests for the Jupiter Toys website using Cypress.

**Application under test:**
https://jupiter.cloud.planittesting.com/#/shop

## Technology stack

-   Cypress 16.5.1
-   Node.js 22.17.0
-   Chrome 159 (headless)
-   Ubuntu Linux
-   JavaScript
-   JSON fixture for checkout data

## Test coverage

  ------------------------------------------------------------------------
  Test area             Coverage                                Test count
  --------------------- --------------------- ----------------------------
  Website launch        Verify website launch                            1

  Header navigation     Header labels; Home,                             4
                        Shop and Contact      
                        navigation            

  Add to cart           Add multiple products                            1

  Remove from cart      Remove selected                                  1
                        product               

  Empty cart            Empty cart                                       1
                        verification          

  Checkout              Complete checkout                                1
                        using JSON fixture    

  **Total**                                                          **9**
  ------------------------------------------------------------------------

## Project structure

``` text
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
│   ├── screenshots/
│   └── videos/
├── backup/
│   └── inspection/
│       ├── inspectCheckout.cy.js
│       └── inspectShop.cy.js
├── cypress.config.js
├── package.json
└── README.md
```

## Prerequisites

Install Node.js and npm. Verify:

``` bash
node --version
npm --version
```

Install dependencies from the project root:

``` bash
npm install
```

## Run tests

Open Cypress:

``` bash
npx cypress open
```

Run all specs in Chrome:

``` bash
npx cypress run --browser chrome
```

Run only checkout:

``` bash
npx cypress run --browser chrome --spec "cypress/e2e/checkout.cy.js"
```

## Test data

Checkout data is stored in `cypress/fixtures/customer.json` and loaded
with `cy.fixture('customer')`. Use synthetic test data only; do not
store real customer or payment information.

## Execution evidence

-   Cypress videos: `cypress/videos/`
-   Failure screenshots: `cypress/screenshots/`

## Latest execution result

Based on the final supplied run: - Spec files: 6 - Tests passed: 9 -
Tests failed: 0 - Pending / skipped: 0 - Reported duration:
approximately 17 seconds - Result: **9/9 passed (100%)**

## Notes

The main test interactions use text, attributes and form `name`
selectors rather than fixed application element IDs. Inspection-only
specs were moved outside `cypress/e2e` and are excluded from the final
functional regression run.

Re-run the complete suite after any changes to tests, fixtures,
configuration or application behaviour.