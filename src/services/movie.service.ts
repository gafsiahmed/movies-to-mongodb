import { type IMovie, type IMovieInput } from "../models/movies.models.js";
import { movieModel } from "../models/movies.models.js";

// Les filtres de GET /api/movies, déjà vérifiés par le controller.
export interface IMovieFilters {
  q: string;
  genre: string;
  sort: string;
  page: number;
  pageSize: number;
}

// Ajoute un "\" devant les caractères spéciaux des regex : "a.b" -> "a\.b"
function escapeRegex(text: string): string {
 return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}


export async function findAllGenres(): Promise<string[]> {
  const genres: string[] = await movieModel.distinct("genres").exec();
  return genres.sort();
}

// export function findMovieById(id: number): IMovie | undefined {
//   return movies.find((movie) => movie.id === id);
// }

export async function searchMovies(filters: IMovieFilters) {
  // 1. Recherche dans le titre (filter renvoie un nouveau tableau : on peut le trier sans toucher à movies)

  type filterType = {
    title?: { $regex: string; $options: string };
    genres?: string;
  };

  const filter: filterType = {};

  const querry = filters.q.trim();
  if(querry !== "") {
    filter.title = { $regex: querry, $options: "i" };
  }

  // 2. Genre
  if (filters.genre !== "") {
    filter.genres = filters.genre;
  }
  // 3. Tri

  let sort : Record <string , -1 | 1> = {};
  if (filters.sort === "rating") {
    sort = { ratingAverage: -1 };
  }
  if (filters.sort === "year") {
    sort = { year: -1 };
  }
  if (filters.sort === "title") {
    sort = { title: 1 };
  }

  // 4. Pagination
  const skip = (filters.page - 1) * filters.pageSize;

  // we will ask mongoDb for the data 
  const items = await movieModel.find(filter)
  .sort(sort)
  .skip(skip)
  .limit(filters.pageSize);

  // pour calculer le nombre totale des films bch na3mlou cound documents fel model

  const totalItems = await movieModel.countDocuments(filter);
  return {
    items,
    totalItems,
    page: filters.page,
    pageSize: filters.pageSize,
   totalPages: Math.ceil(totalItems / filters.pageSize),
  }

}





// export function insertMovie(input: IMovieInput): IMovie {
//   const movie: IMovie = {
//     id: getNextMovieId(),
//     title: input.title.trim(),
//     year: input.year,
//     genres: input.genres,
//     durationMinutes: input.durationMinutes,
//     synopsis: input.synopsis,
//     posterUrl: input.posterUrl,
//     ratingAverage: 0,
//     ratingCount: 0,
//   };
//   movies.push(movie);
//   return movie;
// }

// export function replaceMovie(id: number, input: IMovieInput): IMovie | undefined {
//   const index = movies.findIndex((movie) => movie.id === id);
//   if (index === -1) return undefined;

//   const oldMovie = movies[index];
//   const updatedMovie: IMovie = {
//     ...oldMovie,
//     title: input.title.trim(),
//     year: input.year,
//     genres: input.genres,
//     durationMinutes: input.durationMinutes,
//     synopsis: input.synopsis,
//     posterUrl: input.posterUrl,
//   };
//   movies[index] = updatedMovie;
//   return updatedMovie;
// }

// export function removeMovie(id: number): IMovie | undefined {
//   const index = movies.findIndex((movie) => movie.id === id);
//   if (index === -1) return undefined;
//   const deletedMovie = movies[index];
//   movies.splice(index, 1);
//   return deletedMovie;
// }
