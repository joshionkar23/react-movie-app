import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import GenreSelectorcomponent from '../GenreSelectorcomponent';

// Start the describe block for grouping the GenreSelectorcomponent tests
describe('GenreSelectorcomponent', () => {
  it('renders genres correctly', () => {
    const genres = ['Action', 'Comedy', 'Drama'];
    render(<GenreSelectorcomponent genres={genres} />);

    genres.forEach((genre) => {
      expect(screen.getByText(genre)).toBeInTheDocument();
    });
  });

  it('selects a genre when clicked', () => {
    const genres = ['Action', 'Comedy', 'Drama'];
    render(<GenreSelectorcomponent genres={genres} />);

    const actionButton = screen.getByText('Action');
    const comedyButton = screen.getByText('Comedy');
    expect(actionButton).toHaveStyle('background-color: white');
    expect(comedyButton).toHaveStyle('background-color: white');

    fireEvent.click(actionButton);

    expect(actionButton).toHaveStyle('background-color: blue');
    expect(comedyButton).toHaveStyle('background-color: white');
  });

  it('calls onSelect when a genre is clicked', () => {
    const mockOnSelect = jest.fn();
    const genres = ['Action', 'Comedy', 'Drama'];
    render(<GenreSelectorcomponent genres={genres} onSelect={mockOnSelect} />);
    const actionButton = screen.getByText('Action');
    fireEvent.click(actionButton);

    expect(mockOnSelect).toHaveBeenCalledWith('Action');
  });

  it('sets initial selected genre if provided via props', () => {
    const genres = ['Action', 'Comedy', 'Drama'];
    render(<GenreSelectorcomponent genres={genres} selectedGenre="Comedy" />);
    const comedyButton = screen.getByText('Comedy');
    const actionButton = screen.getByText('Action');

    expect(comedyButton).toHaveStyle('background-color: blue');
    expect(actionButton).toHaveStyle('background-color: white');
  });
});