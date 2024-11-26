describe('searching the site on medium+ screen', () => {
  before(() => {
    // Cypress starts out with a blank slate for each test
    // so we must tell it to visit our website with the `cy.visit()` command.
    // Since we want to visit the same URL at the start of all our tests,
    // we include it in our beforeEach function so that it runs before each test
    cy.visit('/');
    cy.viewport(1280, 800);
  });

  it('has main and categories links', () => {
    // We use the `cy.get()` command to get all elements that match the selector.
    // Then, we use `should` to assert that there are two matched items,
    // which are the two default items.
    cy.get('a.w-auto:nth-child(1)').should('have.text', 'Главная');
    cy.get('a.h-full:nth-child(2)').should('have.text', 'Категории');
    // We can go even further and check that the default todos each contain
    // the correct text. We use the `first` and `last` functions
    // to get just the first and last matched elements individually,
    // and then perform an assertion with `should`.
    // cy.get('.todo-list li').first().should('have.text', 'Pay electric bill')
    // cy.get('.todo-list li').last().should('have.text', 'Walk the dog')
  });
  it('can fetch posts by name "Свадебный распорядитель"', () => {
    cy.get('a.h-full:nth-child(2)').click();
    cy.get('div').contains('Свадьба').click();
    cy.get('div').contains('Свадебный распорядитель').click().wait(1000);
    cy.get('h1')
      .contains('Свадебный распорядитель')
      .should('have.text', 'Свадебный распорядитель');
    cy.get('#post-cards-container').should('have.length.at.least', 1);
  });
});
