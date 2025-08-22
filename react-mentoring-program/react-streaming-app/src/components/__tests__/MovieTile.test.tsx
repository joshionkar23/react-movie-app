import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import MovieTile from '../MovieTile';

describe('MovieTile component', () => {
  const movie = {
    id: '1',
    name: 'Inception',
    releaseYear: '2010',
    imageUrl: 'https://example.com/poster.jpg',
    rating: '5',
    description: '',
    genres: ['Action', 'Sci-Fi']
  };

  test('renders movie information correctly', () => {
    render(<MovieTile movie={movie} onClick={jest.fn()}  onEdit={jest.fn()}   onDelete={jest.fn()} />);

    expect(screen.getByAltText(`${movie.name} poster`)).toHaveAttribute('src', movie.imageUrl);
    expect(screen.getByText(movie.name)).toBeInTheDocument();
    expect(screen.getByText(movie.releaseYear.toString())).toBeInTheDocument();
    expect(screen.getByText(movie.genres.join(', '))).toBeInTheDocument();
  });

  test('calls onClick callback when clicked', () => {
    const handleClick = jest.fn();
    const handleEdit = jest.fn();
    const handleDelete = jest.fn();
    render(<MovieTile movie={movie} onClick={handleClick} onEdit={handleEdit}   onDelete={handleDelete} />);
    
    fireEvent.click(screen.getByText(movie.name));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});