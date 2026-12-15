
describe('Jupiter Toys - Website Launch', () => {

  it('TC_001 - Verify website launch', () => {

    cy.visit('/#/shop');

    cy.title().should('not.be.empty');

    cy.url().should('include', '/shop');

    cy.log('Jupiter Toys website launched successfully');

  });

});
