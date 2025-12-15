const API_KEY = "e5b9c8bc72f31e587f2ba62ec49d87bb";
const BASE_URL = "https://api.themoviedb.org/3";

export async function getTrendingMovies() {
  const res = await fetch(
    `${BASE_URL}/trending/movie/week?api_key=${API_KEY}&language=fr-FR`
  );
  return res.json();
}

export async function getMovieDetails(movieId) {
  const res = await fetch(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=fr-FR`);
  return res.json();
}