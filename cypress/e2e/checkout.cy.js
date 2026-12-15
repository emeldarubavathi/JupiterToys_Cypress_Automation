
describe('Jupiter Toys - Checkout', () => {

  // TC_013 - Successful checkout using JSON fixture
  it('TC_013 - Complete checkout using customer details from JSON', () => {

    cy.fixture('customer').then((customer) => {

      cy.visit('/#/shop');

      cy.contains('li.product h4', 'Teddy Bear')
        .closest('li.product')
        .contains('a', 'Buy')
        .click();

      cy.get('a[href="#/cart"]').click();
      cy.get('a.btn-checkout').click();

      cy.contains('Delivery Details').should('be.visible');

      cy.get('[name="forename"]').type(customer.forename);
      cy.get('[name="surname"]').type(customer.surname);
      cy.get('[name="email"]').type(customer.email);
      cy.get('[name="telephone"]').type(customer.telephone);
      cy.get('[name="address"]').type(customer.address);

      cy.get('[name="cardType"]').select(customer.cardType);
      cy.get('[name="card"]').type(customer.card);

      cy.get('[name="forename"]')
        .should('have.value', customer.forename);

      cy.get('[name="email"]')
        .should('have.value', customer.email);

      cy.get('[name="cardType"]')
        .should('have.value', customer.cardType);

      cy.contains('button', 'Submit').click();

      cy.contains('Processing Order', {
        timeout: 15000
      }).should('be.visible');

      cy.contains(
        `Thanks ${customer.forename}, your order has been accepted.`,
        { timeout: 20000 }
      ).should('be.visible');

      cy.contains(/JT\d+/, {
        timeout: 10000
      }).should('be.visible');

      cy.get('a[href="#/cart"]')
        .should('contain.text', 'Cart (0)');

    });

  }); // Important: TC_013 closed here

  // TC_014 - Mandatory field validation
  it('TC_014 - Verify mandatory field validation messages', () => {

    cy.visit('/#/shop');

    cy.contains('li.product h4', 'Teddy Bear')
      .closest('li.product')
      .contains('a', 'Buy')
      .click();

    cy.get('a[href="#/cart"]').click();
    cy.get('a.btn-checkout').click();

    cy.contains('button', 'Submit').click();

    cy.contains('Forename is required').should('be.visible');
    cy.contains('Email is required').should('be.visible');
    cy.contains('Address is required').should('be.visible');

  });

});
