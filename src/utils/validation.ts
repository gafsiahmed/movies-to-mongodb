// Petites fonctions de validation réutilisées par plusieurs controllers.

// Transforme un id venant de l'URL (toujours du texte) en nombre entier positif.
// "12" -> 12   |   "abc" -> null   |   "0" -> null   |   "-3" -> null   |   "1.5" -> null
export function parseId(value: unknown): number | null {
  if (typeof value !== "string") return null;
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) return null;
  return id;
}

// Vérifie le corps d'une requête POST/PUT /api/movies.
// Renvoie un message d'erreur, ou null si tout est correct.
export function validateMovieInput(body: Record<string, unknown> | undefined): string | null {
  if (!body) return "No data provided.";
  if (typeof body.title !== "string" || body.title.trim() === "") return "title is required.";
  if (!Number.isInteger(body.year) || Number(body.year) < 1888 || Number(body.year) > 2100) {
    return "year must be an integer between 1888 and 2100.";
  }
  if (!Array.isArray(body.genres) || body.genres.length === 0) return "genres must be a non-empty array of strings.";
  for (const genre of body.genres) {
    if (typeof genre !== "string" || genre.trim() === "") return "genres must be a non-empty array of strings.";
  }
  if (!Number.isInteger(body.durationMinutes) || Number(body.durationMinutes) < 1) {
    return "durationMinutes must be a positive integer.";
  }
  if (typeof body.synopsis !== "string") return "synopsis must be a string.";
  if (typeof body.posterUrl !== "string") return "posterUrl must be a string.";
  return null;
}
