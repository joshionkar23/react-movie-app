describe('SearchComponent', () => {

  it('should render the search input with the initial query', () => {
    cy.visit('http://localhost:3000'); // Adjust the path as necessary

    // Find the input element by placeholder text
    cy.get('input[placeholder="Search..."]')
      .should('exist')
      .and('have.value', ''); // Check that the input is empty initially
  });

  it('should update the query when typing', () => {
    cy.visit('http://localhost:3000'); // Adjust the path as necessary

    // Type into the search input
    cy.get('input[placeholder="Search..."]')
      .type('Action')
      .should('have.value', 'Action'); // Ensure the value is updated to "Action"
  });
});