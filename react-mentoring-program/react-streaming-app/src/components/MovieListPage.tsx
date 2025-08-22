import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../components/css/MovieList.css';
import { Movie, MovieApiModel } from '../models/movie.model';
import DeleteDialog from './DeleteDialog';
import GenreSelectorcomponent from './GenreSelectorcomponent';
import MovieTile from './MovieTile';
import SearchComponent from './SearchComponent';
import SortControl from './SortControl';
import { useNavigate, useSearchParams, Outlet, useParams, useLocation  } from 'react-router-dom';

const MovieListComponent = () => {
  const genresList = ['All', 'Comedy', 'Fantasy', 'Family', 'Music', 'Animation'];
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { movieId } = useParams();
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showSearch, setShowSearch] = useState(true);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [dialogTitle, setDialogTitle] = useState('Add Movie');
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [movieToDelete, setMovieToDelete] = useState(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [fetchMovies, setFetchMovies] = useState<string>('');
  const location = useLocation();
  const [refreshFlag, setRefreshFlag] = useState(0);
  const [searchQuery, setSearchQuery] = useState<string>(() => searchParams.get('search') || '');
  const [activeGenre, setActiveGenre] = useState<string>(() => searchParams.get('genre') || 'All');
  const [sortCriterion, setSortCriterion] = useState<string>(() => searchParams.get('sort') || '');
  

  useEffect(() => {
    const params: any = {};
    if (searchQuery) params.search = searchQuery;
    if (activeGenre && activeGenre !== 'All') params.genre = activeGenre;
    if (sortCriterion) params.sort = sortCriterion;

    setSearchParams(params);
  }, [searchQuery, activeGenre, sortCriterion, setSearchParams]);

useEffect(() => {
  if (location.state?.refresh) {
    setRefreshFlag(f => f + 1);
    window.history.replaceState({}, document.title);
  }
}, [location]);

  useEffect(() => {
    const params: any = {};

    if (searchQuery) params.search = searchQuery;
    if (activeGenre && activeGenre !== 'All') params.genre = activeGenre;
    if (sortCriterion) params.sort = sortCriterion;

    setSearchParams(params);
  }, [searchQuery, activeGenre, sortCriterion, setSearchParams]);

  useEffect(() => {
        let cancelToken: any;
        
        const fetchMovies = async () => {
          try {
            setIsLoading(true);
    
            if (cancelToken) {
              cancelToken.cancel();
            }
    
            cancelToken = axios.CancelToken.source();
    
            const params = {
              sortOrder: 'asc',
              search: searchQuery,
              searchBy: 'title',
              sortBy: sortCriterion || undefined,
              filter: activeGenre !== 'All' ? activeGenre : undefined,
              limit: 100,
            };
    
            const response = await axios.get<MovieApiModel>('http://localhost:4000/movies', {
              params,
              cancelToken: cancelToken.token,
            });
            console.log(response)
            if ((response.data.data as any).length) {
              const mappedData: Movie[] = [];
              response.data.data.forEach((movie) => {
                mappedData.push({
                  id: movie.id,
                name: movie.title,
                releaseYear: movie.release_date,
                imageUrl: movie.poster_path,
                rating:  movie.vote_average,
                genre: movie.genres.join(','),
                duration: movie.runtime,
                description: movie.overview,
                })
              });
              setMovies(mappedData); 
          }
          } catch (error) {
            if (axios.isCancel(error)) {
              console.log('Previous request cancelled');
            } else {
              console.error('Failed to fetch movies', error);
            }
          } finally {
            setIsLoading(false); 
          }
        };
    
        fetchMovies();
    
        return () => cancelToken && cancelToken.cancel();
      }, [searchQuery, activeGenre, sortCriterion, fetchMovies, refreshFlag]);

  const handleGenreSelect = (genre: string) => setActiveGenre(genre);
  const handleSortChange = (criterion: string) => setSortCriterion(criterion);

  const handleSearchButtonClick = () => {
    setShowSearch(true);
    setSelectedMovie(null);
    navigate(`/`);
  };

  const handleFormSubmit = (movie: any) => {
    if (dialogTitle === 'Add Movie') {
      console.log('movie')
      console.log(movie)
      setMovies([...movies, { ...{...movie, }, id: movies.length + 1 }]);
    } else {
      setMovies(movies.map(m => (m.id === movie.id ? { ...movie } : m)));
    }
  };

  const handleSearchSubmit = (query: string) => setSearchQuery(query);

  const showDeleteConfirmation = (movieId: any) => {
    setMovieToDelete(movieId);
    setShowDeleteDialog(true);
  };

  const handleDeleteMovie = async () => {
    try {
    const response = await axios.delete(`http://localhost:4000/movies/${movieToDelete}`);
    setShowDeleteDialog(false);
    setMovieToDelete(null);
    setFetchMovies('delete')
  } catch (error) {
    console.error('Failed to delete movie:', error);
  }
  };

  const onMovieTileClick = (movie: Movie) => {
    setSelectedMovie(movie as any);
    navigate(`/${movie.id}${searchParams.toString() ? `?${searchParams.toString()}` : ''}`);
  };

  const handleAddMovieClick = () => {
    navigate(`/new${searchParams.toString() ? `?${searchParams.toString()}` : ''}`);
  };
  
  const handleEditMovieClick = (movie: Movie) => {
    navigate(`/${movie.id}/edit${searchParams.toString() ? `?${searchParams.toString()}` : ''}`);
  };

  return (
    <div className="app-container">
    <header className="header">
      <div className="title">netflixroulette</div>
      <div className="right-content">
        {!movieId ? (
          <button onClick={handleAddMovieClick}>Add Movie</button>
        ) : (
          <button onClick={() => navigate(`/`)}>🔍</button>
        )}
      </div>
    </header>

    <div className="center-content">
      {!movieId && <SearchComponent initialQuery={searchQuery} onSearch={handleSearchSubmit} />}
      <Outlet />
    </div>

      <div className="tabs-sort">
      <GenreSelectorcomponent
          className={"genre-selector"}
          genres={genresList}
          selectedGenre={activeGenre}
          onSelect={handleGenreSelect}
        />
        <SortControl className="sort-control" selectedValue={sortCriterion} onChange={handleSortChange} />
      </div>

      <div className="movie-list-container">
        <div className="movie-list-count">Showing {movies.length} movies</div>
        <div className="movie-list">
          {movies.map((movie, index) => (
            <MovieTile
            key={movie.id}
            movie={movie}
            onClick={() => onMovieTileClick(movie)}
            onEdit={handleEditMovieClick}
            onDelete={showDeleteConfirmation}
          />
          ))}
        </div>
      </div>

{showDeleteDialog && (
        <DeleteDialog onClose={() => setShowDeleteDialog(false)} onConfirm={handleDeleteMovie} />
      )}
    </div>
  );
};

export default MovieListComponent;