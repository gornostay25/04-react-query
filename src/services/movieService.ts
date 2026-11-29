import axios from "axios";
import type { SearchMoviesResponse } from "../types/movie";

export async function fetchMovies(
  query: string,
  page: number,
): Promise<SearchMoviesResponse> {
  const token = import.meta.env.VITE_TMDB_TOKEN;

  const { data } = await axios.get<SearchMoviesResponse>(
    "https://api.themoviedb.org/3/search/movie",
    {
      params: { query, page },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data;
}
