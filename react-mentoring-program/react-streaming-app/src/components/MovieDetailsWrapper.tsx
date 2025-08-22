import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Movie, MovieApiListModel } from '../models/movie.model';
import MovieDetails from './MovieDetails';

const MovieDetailsWrapper: React.FC = () => {
  const { movieId } = useParams(); // Get movieId from URL
  const [movie, setMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get<MovieApiListModel>(`http://localhost:4000/movies/${movieId}`);
        setMovie({
          id: response.data.id,
          name: response.data.title,
          releaseYear: response.data.release_date,
          imageUrl: response.data.poster_path,
          rating: response.data.vote_average,
          genre: response.data.genres.join(','),
          duration: response.data.runtime,
          description: response.data.overview,
        });
      } catch (error) {
        console.error('Error fetching movie details:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovie();
  }, [movieId]);

  if (isLoading) return <p>Loading...</p>;
  return movie ? <MovieDetails movie={movie} /> : <p>Movie not found</p>;
};

export default MovieDetailsWrapper;