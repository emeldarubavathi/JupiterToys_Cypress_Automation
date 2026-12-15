
describe('Jupiter Toys - Empty Cart', () => {
  it('TC_012 - Empty all products from cart', () => {
    cy.visit('/#/shop');

    // Add two products
    cy.contains('li.product h4', 'Teddy Bear')
      .closest('li.product')
      .contains('a', 'Buy')
      .click();

    cy.contains('li.product h4', 'Stuffed Frog')
      .closest('li.product')
      .contains('a', 'Buy')
      .click();

    // Open cart
    cy.get('a[href="#/cart"]').click();

    // Verify cart has two products
    cy.get('tr.cart-item').should('have.length', 2);

    // Click Empty Cart
    cy.contains('a', 'Empty Cart').click();

    // Confirm empty cart
    cy.get('.popup.modal')
      .should('be.visible')
      .contains('a.btn-success', 'Yes')
      .click();

    // Verify cart is empty
    cy.get('tr.cart-item').should('not.exist');
    cy.contains('Your cart is empty').should('be.visible');
    cy.get('a[href="#/cart"]').should('contain.text', 'Cart (0)');
  });
});
