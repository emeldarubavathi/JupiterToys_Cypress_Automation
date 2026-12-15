
describe('Jupiter Toys - Remove from Cart', () => {
  it('TC_011 - Remove a selected product from cart', () => {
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

    // Verify both products
    cy.contains('tr.cart-item', 'Teddy Bear').should('be.visible');
    cy.contains('tr.cart-item', 'Stuffed Frog').should('be.visible');

    
// Remove Teddy Bear
cy.contains('tr.cart-item', 'Teddy Bear')
  .find('a.remove-item')
  .click();

// Verify confirmation dialog
cy.get('.popup.modal')
  .should('be.visible')
  .contains('a.btn-success', 'Yes')
  .click();

// Verify Teddy Bear is removed
cy.contains('tr.cart-item', 'Teddy Bear')
  .should('not.exist');

// Verify Stuffed Frog remains
cy.contains('tr.cart-item', 'Stuffed Frog')
  .should('be.visible');

// Verify cart count
cy.get('a[href="#/cart"]')
  .should('contain.text', 'Cart (1)');

  });
});
