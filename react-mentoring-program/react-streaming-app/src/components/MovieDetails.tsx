import React from 'react';
import { Movie } from '../models/movie.model';

interface MovieDetailsProps {
  movie: Movie;
}

const MovieDetails: React.FC<MovieDetailsProps> = ({ movie }) => {
  return (
    <div className="movie-details" style={{ display: 'flex' }}>
      <img style={{height: '250px'}} src={movie.imageUrl} alt={`${movie.name} poster`} />
      <div>
        <h1>{movie.name}</h1>
        <p>Release Year: {movie.releaseYear}</p>
        <p>Rating: {movie.rating}</p>
        <p>Duration: {movie.duration}</p>
        <p>Description: {movie.description}</p>
      </div>
    </div>
  );
};

export default MovieDetails;