import { type Request, type Response } from "express";
import { findAllGenres , searchMovies } from "../services/movie.service.js";
import { parseId, validateMovieInput } from "../utils/validation.js";

const SORT_VALUES = ["rating", "year", "title"];

// GET /api/genres
export const getGenres = async (req: Request, res: Response) => {
  res.status(200).json({
    message: "Genres fetched.",
    data: await findAllGenres(),
  });
};

// GET /api/movies?q=harbor&genre=Drama&sort=rating&page=1&pageSize=10
export const getMovies = async(req: Request, res: Response) => {
  const q = typeof req.query.q === "string" ? req.query.q : "";
  const genre = typeof req.query.genre === "string" ? req.query.genre : "";
  const sort = typeof req.query.sort === "string" ? req.query.sort : "";
  const page = Number(req.query.page ?? 1);
  const pageSize = Number(req.query.pageSize ?? 10);

  if (!Number.isInteger(page) || page < 1) {
    res.status(400).json({ message: "page must be an integer greater than or equal to 1." });
    return;
  }
  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 50) {
    res.status(400).json({ message: "pageSize must be an integer between 1 and 50." });
    return;
  }
  if (sort !== "" && !SORT_VALUES.includes(sort)) {
    res.status(400).json({ message: "sort must be one of: rating, year, title." });
    return;
  }

  res.status(200).json({
    message: "Movies fetched.",
    data: await searchMovies({ q, genre, sort, page, pageSize }),
  });
};

// // GET /api/movies/:id
// export const getMovieById = (req: Request, res: Response) => {
//   const id = parseId(req.params.id);
//   if (id === null) {
//     res.status(400).json({ message: "Invalid movie id." });
//     return;
//   }
//   const movie = findMovieById(id);
//   if (!movie) {
//     res.status(404).json({ message: "Movie not found." });
//     return;
//   }
//   res.status(200).json({ message: "Movie fetched.", data: movie });
// };

// // POST /api/movies   (admin)
// export const createMovie = (req: Request, res: Response) => {
//   const error = validateMovieInput(req.body);
//   if (error) {
//     res.status(400).json({ message: error });
//     return;
//   }
//   res.status(201).json({ message: "Movie created.", data: insertMovie(req.body) });
// };

// // PUT /api/movies/:id   (admin)
// export const updateMovie = (req: Request, res: Response) => {
//   const id = parseId(req.params.id);
//   if (id === null) {
//     res.status(400).json({ message: "Invalid movie id." });
//     return;
//   }
//   if (!findMovieById(id)) {
//     res.status(404).json({ message: "Movie not found." });
//     return;
//   }
//   const error = validateMovieInput(req.body);
//   if (error) {
//     res.status(400).json({ message: error });
//     return;
//   }
//   res.status(200).json({ message: "Movie updated.", data: replaceMovie(id, req.body) });
// };

// // DELETE /api/movies/:id   (admin)
// export const deleteMovie = (req: Request, res: Response) => {
//   const id = parseId(req.params.id);
//   if (id === null) {
//     res.status(400).json({ message: "Invalid movie id." });
//     return;
//   }
//   const deletedMovie = removeMovie(id);
//   if (!deletedMovie) {
//     res.status(404).json({ message: "Movie not found." });
//     return;
//   }
//   res.status(200).json({ message: "Movie deleted.", data: deletedMovie });
// };
