describe('Movie List Page E2E', () => {
    const baseUrl = 'http://localhost:3000/';
  
    beforeEach(() => {
      cy.fixture('movies.json').then((moviesFixture) => {
        cy.intercept('GET', '**/movies*', (req) => {
          const url = new URL(req.url);
          const search = url.searchParams.get('search') || '';
          const filter = url.searchParams.get('filter') || '';
          const sortBy = url.searchParams.get('sortBy') || '';
  
          let filteredMovies = [...moviesFixture.data];
  
          // Filter by search term in title (case-insensitive)
          if (search) {
            filteredMovies = filteredMovies.filter((m) =>
              m.title.toLowerCase().includes(search.toLowerCase())
            );
          }
  
          // Filter by genre (exact match against genres array)
          if (filter) {
            filteredMovies = filteredMovies.filter((m) =>
              m.genres.includes(filter)
            );
          }
  
          // Sort by criteria
          if (sortBy) {
            if (sortBy === 'releaseYear') {
              filteredMovies.sort(
                (a, b) => new Date(a.release_date).getTime() - new Date(b.release_date).getTime()
              );
            }
            else if (sortBy === 'rating') {
              filteredMovies.sort((a, b) => b.vote_average - a.vote_average);
            }
            // Add any other sort criteria here as needed
          }
  
          req.reply({
            statusCode: 200,
            body: { data: filteredMovies },
          });
        }).as('getMovies');

        cy.intercept('GET', /\/movies\/\d+$/, (req) => {
            // Extract movieId from URL
            const movieIdMatch = req.url.match(/\/movies\/(\d+)$/);
            const movieId = movieIdMatch ? parseInt(movieIdMatch[1], 10) : null;
      
            const movie = moviesFixture.data.find(m => m.id === movieId);
      
            if (movie) {
              req.reply({
                statusCode: 200,
                body: movie,
              });
            } else {
              req.reply({
                statusCode: 404,
                body: { message: 'Movie not found' },
              });
            }
          }).as('getMovieDetail');
      });
  
      cy.visit(baseUrl);
      cy.wait('@getMovies');
    });
  
    it('should render the search input with empty initial query', () => {
      cy.get('input[placeholder="Search..."]').should('exist').and('have.value', '');
    });
  
    it('should search movies by query', () => {
      const searchTerm = 'Coo';
  
      cy.get('input[placeholder="Search..."]').clear().type(searchTerm);
      cy.get('button').contains(/^Search$/).click();
  
      cy.url().should('include', `search=${searchTerm}`);
  
      cy.get('.movie-tile')
        .should('exist')
        .and('have.length.greaterThan', 0)
        .first()
        .contains(searchTerm, { matchCase: false });
    });
  
    it('should filter movies by genre', () => {
      cy.get('.genre-selector').should('exist');
      cy.get('.genre-selector').contains('Comedy').click();
      cy.url().should('include', 'genre=Comedy');
  
      cy.get('.movie-list .movie-tile').each(($tile) => {
        cy.wrap($tile)
          .invoke('text')
          .should('match', /Cocoon/i);
      });
    });
  
    it('should navigate to movie details and preserve query params', () => {
      const searchTerm = 'Coo';
      cy.get('input[placeholder="Search..."]').clear().type(searchTerm);
      cy.get('button').contains(/^Search$/).click();
      cy.url().should('include', `search=${searchTerm}`);
      cy.get('.movie-list .movie-tile').first().click();
  
      cy.url().should('match', new RegExp(`\\/[0-9]+\\?search=${searchTerm}`));
      cy.get('.movie-details').should('exist').and('contain.text', 'Description');
    });
  
    it('should delete a movie', () => {
      cy.get('.movie-list .movie-tile').first().within(() => {
        cy.get('.menu-icon').click();
        cy.get('.delete-menu').click();
      });
  
      cy.get('.dialog').should('exist');
      cy.get('.dialog-confirm-button').contains('Confirm').click();
  
      cy.get('.movie-list-count').invoke('text').then((text) => {
        const count = parseInt(text.match(/\d+/)[0], 10);
        expect(count).to.be.lessThan(50);
      });
    });
  });