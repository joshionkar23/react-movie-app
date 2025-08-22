import React, { useState } from 'react';
import './css/MovieTile.css';
import { Movie } from '../models/movie.model';

interface MovieProps {
  movie: Movie;
  onClick: () => void;
  onEdit: (movie: any) => void;
  onDelete: (movieId: string) => void;
}

const MovieTile: React.FC<MovieProps> = ({ movie, onClick, onEdit, onDelete }) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="movie-tile"  onClick={onClick}>
      <div className="movie-tile-header">
        <img src={movie.imageUrl} alt={`${movie.name} poster`} />
        <div className="menu-icon" onClick={(e) => {e.stopPropagation(); setShowMenu(!showMenu)}}>⋮</div>
        {showMenu && (
          <div className="menu">
            <div className="menu-item" onClick={(e) => {e.stopPropagation(); onEdit(movie)}}>Edit</div>
            <div id='delete-menu' className="menu-item delete-menu" onClick={(e) =>{e.stopPropagation(); onDelete(movie.id || '')}}>Delete</div>
          </div>
        )}
      </div>
      <h2>{movie.name}</h2>
      <p>{movie.releaseYear}</p>
      <p>{(movie.genres || []).join(', ')}</p>
    </div>
  );
};

export default MovieTile;