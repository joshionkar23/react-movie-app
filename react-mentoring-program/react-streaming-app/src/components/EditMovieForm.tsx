import React, { useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import Dialog from './Dialog';
import MovieForm from './MovieForm';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import axios from 'axios';

interface MovieFormData {
  name: string;
  releaseYear: string;
  imageUrl: string;
  rating: number;
  genre: string;
  duration: string;
  description: string;
}

const EditMovieForm = () => {
  const { movieId } = useParams<{ movieId: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<MovieFormData>({
    defaultValues: {
      name: '',
      releaseYear: '',
      imageUrl: '',
      rating: 0,
      genre: '',
      duration: '',
      description: ''
    }
  });

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        if (!movieId) return;
        const response = await axios.get(`http://localhost:4000/movies/${movieId}`);
        const movie = response.data;

        reset({
          name: movie.title || '',
          releaseYear: movie.release_date || '',
          imageUrl: movie.poster_path || '',
          rating: movie.vote_average || 0,
          genre: movie.genres ? movie.genres.join(',') : '',
          duration: movie.runtime ? movie.runtime.toString() : '',
          description: movie.overview || ''
        });
      } catch (error) {
        console.error('Failed to load movie for editing:', error);
      }
    };
    fetchMovie();
  }, [movieId, reset]);

  const onSubmit: SubmitHandler<MovieFormData> = async (data) => {
    try {
      if (!movieId) return;

      const request = {
        id: Number(movieId),
        title: data.name,
        vote_average: Number(data.rating),
        release_date: data.releaseYear,
        poster_path: data.imageUrl,
        overview: data.description,
        runtime: Number(data.duration),
        genres: data.genre.split(',').map(g => g.trim()),
      };

      await axios.put(`http://localhost:4000/movies`, request);

      navigate(`/${movieId}${searchParams.toString() ? `?${searchParams.toString()}` : ''}`, { replace: true, state: { refresh: true } });
    } catch (error) {
      console.error('Failed to update movie:', error);
    }
  };

  const onClose = () => {
    navigate('/');
  };

  return (
    <Dialog title="Edit Movie" onClose={onClose}>
      <MovieForm 
        control={control} 
        errors={errors} 
        onSubmit={handleSubmit(onSubmit)} 
        onReset={() => reset()} 
      />
    </Dialog>
  );
};

export default EditMovieForm;