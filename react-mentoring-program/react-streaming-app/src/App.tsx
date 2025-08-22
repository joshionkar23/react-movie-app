import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MovieListComponent from './components/MovieListPage';
import MovieDetailsWrapper from './components/MovieDetailsWrapper';
import EditMovieForm from './components/EditMovieForm';
import AddMovieForm from './components/AddMovieForm';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MovieListComponent />} />
        <Route path="/new" element={<AddMovieForm />} />
        <Route path="/:movieId" element={<MovieDetailsWrapper />} />
        <Route path="/:movieId/edit" element={<EditMovieForm />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;