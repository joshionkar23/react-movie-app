export type MovieApiModel = {
  data: MovieApiListModel[];
};

export type MovieApiListModel = {
  id: string;
  title: string;
  tagline: string;
  vote_average: string;
  vote_count: string;
  release_date: string;
  poster_path: string;
  overview: string;
  budget: string;
  revenue: string;
  genres: string[];
  runtime: string;
}

export type Movie = {
  id?: string;
  name?: string;
  releaseYear?: string;
  imageUrl?: string;
  rating?: string;
  genre?: string;
  duration?: string;
  description?: string;
  genres?: string[];
};