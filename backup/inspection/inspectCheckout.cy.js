
describe('Jupiter Toys - Checkout Inspection', () => {
  it('Inspect rendered checkout form', () => {
    cy.visit('/#/shop');

    cy.contains('li.product h4', 'Teddy Bear')
      .closest('li.product')
      .contains('a', 'Buy')
      .click();

    cy.get('a[href="#/cart"]').click();

    cy.get('a.btn-checkout').click();

    // Wait until Angular renders the checkout form
    cy.contains('Delivery Details').should('be.visible');

    cy.get('div[ng-view]').then(($view) => {
      cy.task('print', $view.html());
    });
  });
});
