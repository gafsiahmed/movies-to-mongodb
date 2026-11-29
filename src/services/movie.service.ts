import { movies, getNextMovieId, type IMovie, type IMovieInput, type IMoviePage } from "../models/movies.models.js";


// Les filtres de GET /api/movies, déjà vérifiés par le controller.
export interface IMovieFilters {
  q: string;
  genre: string;
  sort: string;
  page: number;
  pageSize: number;
}

export function findAllGenres(): string[] {
  const genres: string[] = [];
  for (const movie of movies) {
    for (const genre of movie.genres) {
      if (!genres.includes(genre)) genres.push(genre);
    }
  }
  return genres.sort();
}

export function findMovieById(id: number): IMovie | undefined {
  return movies.find((movie) => movie.id === id);
}

export function searchMovies(filters: IMovieFilters): IMoviePage {
  // 1. Recherche dans le titre (filter renvoie un nouveau tableau : on peut le trier sans toucher à movies)
  const q = filters.q.trim().toLowerCase();
  let result = movies.filter((movie) => movie.title.toLowerCase().includes(q));

  // 2. Genre
  if (filters.genre !== "") {
    result = result.filter((movie) => movie.genres.includes(filters.genre));
  }

  // 3. Tri
  if (filters.sort === "rating") result.sort((a, b) => b.ratingAverage - a.ratingAverage);
  if (filters.sort === "year") result.sort((a, b) => b.year - a.year);
  if (filters.sort === "title") result.sort((a, b) => a.title.localeCompare(b.title));

  // 4. Pagination
  const total = result.length;
  const start = (filters.page - 1) * filters.pageSize;
  const items = result.slice(start, start + filters.pageSize);

  return {
    items,
    page: filters.page,
    pageSize: filters.pageSize,
    total,
    totalPages: Math.ceil(total / filters.pageSize),
  };
}

export function insertMovie(input: IMovieInput): IMovie {
  const movie: IMovie = {
    id: getNextMovieId(),
    title: input.title.trim(),
    year: input.year,
    genres: input.genres,
    durationMinutes: input.durationMinutes,
    synopsis: input.synopsis,
    posterUrl: input.posterUrl,
    ratingAverage: 0,
    ratingCount: 0,
  };
  movies.push(movie);
  return movie;
}

export function replaceMovie(id: number, input: IMovieInput): IMovie | undefined {
  const index = movies.findIndex((movie) => movie.id === id);
  if (index === -1) return undefined;

  const oldMovie = movies[index];
  const updatedMovie: IMovie = {
    ...oldMovie,
    title: input.title.trim(),
    year: input.year,
    genres: input.genres,
    durationMinutes: input.durationMinutes,
    synopsis: input.synopsis,
    posterUrl: input.posterUrl,
  };
  movies[index] = updatedMovie;
  return updatedMovie;
}

export function removeMovie(id: number): IMovie | undefined {
  const index = movies.findIndex((movie) => movie.id === id);
  if (index === -1) return undefined;
  const deletedMovie = movies[index];
  movies.splice(index, 1);
  return deletedMovie;
}
