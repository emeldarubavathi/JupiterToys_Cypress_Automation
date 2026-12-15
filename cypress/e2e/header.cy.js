
describe('Jupiter Toys - Header Functionality', () => {

  beforeEach(() => {
    cy.visit('/#/shop');
  });

  // TC_002 - Verify header names
  it('Verify header navigation names', () => {

    cy.get('a[href="#/home"]').should('contain.text', 'Home');
    cy.get('a[href="#/shop"]').should('contain.text', 'Shop');
    cy.get('a[href="#/contact"]').should('contain.text', 'Contact');

  });

  // TC_003 - Verify Home navigation
  it('Verify Home navigation', () => {

    cy.get('a[href="#/home"]').click();

    cy.location('hash').should('eq', '#/home');

  });

  // TC_004 - Verify Shop navigation
  it('Verify Shop navigation', () => {

    cy.get('a[href="#/shop"]').click();

    cy.location('hash').should('eq', '#/shop');

  });

  // TC_005 - Verify Contact navigation
  it('Verify Contact navigation', () => {

    cy.get('a[href="#/contact"]').click();

    cy.location('hash').should('eq', '#/contact');

  });

});
