import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import Dialog from './Dialog';
import MovieForm from './MovieForm';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import './css/AddMovieForm.css';

interface MovieFormData {
  name: string;
  releaseYear: string;
  imageUrl: string;
  rating: number;
  genre: string;
  duration: string;
  description: string;
}

const AddMovieForm = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const { control, handleSubmit, reset, formState: { errors } } = useForm<MovieFormData>({
    defaultValues: {
      name: '',
      releaseYear: '',
      imageUrl: '',
      rating: 0,
      genre: '',
      duration: '',
      description: '',
    }
  });

  const onSubmit: SubmitHandler<MovieFormData> = async (data) => {
    try {
      const request = {
        title: data.name,
        vote_average: Number(data.rating),
        release_date: data.releaseYear,
        poster_path: data.imageUrl,
        overview: data.description,
        runtime: Number(data.duration),
        genres: data.genre.split(',').map(g => g.trim()),
      };
      const response = await axios.post('http://localhost:4000/movies', request);
      const newMovieId = response.data.id;
      
      navigate(`/${newMovieId}${searchParams.toString() ? `?${searchParams.toString()}` : ''}`, { replace: true });
    } catch (error) {
      console.error('Failed to add movie:', error);
    }
  };

  const onClose = () => {
    navigate('/');
  };

  return (
    <Dialog title="Add Movie" onClose={onClose}>
      <MovieForm
        control={control}
        errors={errors}
        onSubmit={handleSubmit(onSubmit)}
        onReset={() => reset()}
      />
    </Dialog>
  );
};

export default AddMovieForm;