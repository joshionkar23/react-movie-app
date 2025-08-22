import React from 'react';
import { render, screen } from '@testing-library/react';
import MovieDetails from '../MovieDetails';

describe('MovieDetails component', () => {
  const movie = {
    imageUrl: 'https://example.com/poster.jpg',
    name: 'Inception',
    releaseYear: 2010,
    rating: 8.8,
    duration: '2h 28m',
    description: 'A mind-bending thriller by Christopher Nolan.'
  };

  test('renders movie details correctly', () => {
    render(<MovieDetails movie={movie} />);

    expect(screen.getByAltText(`${movie.name} poster`)).toHaveAttribute('src', movie.imageUrl);
    expect(screen.getByText(movie.name)).toBeInTheDocument();
    expect(screen.getByText(`Release Year: ${movie.releaseYear}`)).toBeInTheDocument();
    expect(screen.getByText(`Rating: ${movie.rating}`)).toBeInTheDocument();
    expect(screen.getByText(`Duration: ${movie.duration}`)).toBeInTheDocument();
    expect(screen.getByText(`Description: ${movie.description}`)).toBeInTheDocument();
  });
});