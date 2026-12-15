
describe('Jupiter Toys - Shop Inspection', () => {

  it('TC_009 - Inspect complete product card structure', () => {

    cy.visit('/#/shop');

    cy.get('h4').each(($heading, index) => {

      const productName = $heading.text().trim();

      const ancestors = [];

      $heading.parents().each((i, element) => {

        if (i < 5) {
          ancestors.push({
            tag: element.tagName,
            className: element.className,
            html: element.outerHTML
          });
        }

      });

      cy.writeFile(
        'product-card-details.json',
        {
          productName: productName,
          ancestors: ancestors
        },
        { flag: index === 0 ? 'w' : 'a' }
      );

    });

  });

});
