describe('GenreSelectorcomponent', () => {
  it('should render all genre buttons', () => {
    cy.visit('http://localhost:3000/');

    cy.contains('button', 'All').should('exist');
    cy.contains('button', 'Comedy').should('exist');
    cy.contains('button', 'Family').should('exist');
  });

  it('should select a genre and update its style', () => {
    cy.visit('http://localhost:3000/');

    cy.contains('button', 'Comedy')
      .click()
      .should('have.css', 'background-color', 'rgb(0, 0, 255)')
      .and('have.css', 'color', 'rgb(255, 255, 255)'); 
  });

  it('should indicate Comedy is selected, and other buttons are not selected', () => {
    cy.visit('http://localhost:3000/');

    cy.contains('button', 'Comedy').click();

    cy.contains('button', 'Comedy')
      .should('have.css', 'background-color', 'rgb(0, 0, 255)');

    cy.contains('button', 'Family')
      .should('have.css', 'background-color', 'rgb(255, 255, 255)');
    cy.contains('button', 'All')
      .should('have.css', 'background-color', 'rgb(255, 255, 255)');
  });
});