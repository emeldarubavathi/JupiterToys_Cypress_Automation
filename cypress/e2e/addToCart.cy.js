
describe('Jupiter Toys - Add to Cart', () => {

  it('TC_010 - Add multiple products to cart', () => {

    cy.visit('/#/shop');

    // Verify shop page
    cy.get('li.product').should('have.length', 8);

    // Add Teddy Bear
    cy.contains('li.product h4', 'Teddy Bear')
      .closest('li.product')
      .contains('a', 'Buy')
      .click();

    // Add Stuffed Frog
    cy.contains('li.product h4', 'Stuffed Frog')
      .closest('li.product')
      .contains('a', 'Buy')
      .click();

    // Verify cart count
    cy.get('a[href="#/cart"]')
      .should('contain.text', 'Cart (2)');

    // Open cart
    cy.get('a[href="#/cart"]').click();

    // Verify selected products
    cy.contains('Teddy Bear').should('be.visible');
    cy.contains('Stuffed Frog').should('be.visible');

  });

});

