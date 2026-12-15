
describe('Jupiter Toys - Checkout', () => {

  it('TC_013 - Complete checkout using customer details from JSON', () => {

    cy.fixture('customer').then((customer) => {

      // 1. Open shop and add product
      cy.visit('/#/shop');

      cy.contains('li.product h4', 'Teddy Bear')
        .closest('li.product')
        .contains('a', 'Buy')
        .click();

      // 2. Navigate to checkout
      cy.get('a[href="#/cart"]').click();
      cy.get('a.btn-checkout').click();

      cy.contains('Delivery Details').should('be.visible');

      // 3. Enter delivery details
      cy.get('[name="forename"]').type(customer.forename);
      cy.get('[name="surname"]').type(customer.surname);
      cy.get('[name="email"]').type(customer.email);
      cy.get('[name="telephone"]').type(customer.telephone);
      cy.get('[name="address"]').type(customer.address);

      // 4. Enter payment details
      cy.get('[name="cardType"]').select(customer.cardType);
      cy.get('[name="card"]').type(customer.card);

      // 5. Verify entered values
      cy.get('[name="forename"]')
        .should('have.value', customer.forename);

      cy.get('[name="email"]')
        .should('have.value', customer.email);

      cy.get('[name="cardType"]')
        .should('have.value', customer.cardType);

      // 6. Submit order
      cy.contains('button', 'Submit').click();

      // 7. Verify order confirmation
      cy.contains('Processing Order', {
        timeout: 15000
      }).should('be.visible');

      cy.contains(
        `Thanks ${customer.forename}, your order has been accepted.`,
        { timeout: 20000 }
      ).should('be.visible');

      // 8. Verify order number
      cy.contains(/JT\d+/, {
        timeout: 10000
      }).should('be.visible');

      // 9. Verify cart is empty after purchase
      cy.get('a[href="#/cart"]')
        .should('contain.text', 'Cart (0)');

    });

  });

});
