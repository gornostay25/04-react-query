import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import ReactPaginateImport from "react-paginate";
import toast from "react-hot-toast";
import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";
import { fetchMovies } from "../../services/movieService";
import type { Movie } from "../../types/movie";
import css from "./App.module.css";

type ReactPaginateComponent = typeof ReactPaginateImport;

const ReactPaginate: ReactPaginateComponent =
  typeof ReactPaginateImport === "function"
    ? ReactPaginateImport
    : (
        ReactPaginateImport as ReactPaginateComponent & {
          default: ReactPaginateComponent;
        }
      ).default;

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const { data, isPending, isError } = useQuery({
    queryKey: ["movies", searchQuery, page],
    queryFn: () => fetchMovies(searchQuery, page),
    enabled: searchQuery.length > 0,
  });

  const movies = data?.results ?? [];
  const totalPages = data?.total_pages ?? 0;

  useEffect(() => {
    if (!searchQuery || isPending || isError || !data) return;
    if (data.results.length === 0) {
      toast.error("No movies found for your request");
    }
  }, [searchQuery, isPending, isError, data]);

  function handleSearch(query: string) {
    setSearchQuery(query);
    setPage(1);
    setSelectedMovie(null);
  }

  function handleSelectMovie(movie: Movie) {
    setSelectedMovie(movie);
  }

  function handleCloseModal() {
    setSelectedMovie(null);
  }

  const showGrid = !isPending && !isError && movies.length > 0;

  return (
    <div className={css.app}>
      <SearchBar onSubmit={handleSearch} />
      {searchQuery && isPending && <Loader />}
      {searchQuery && !isPending && isError && <ErrorMessage />}
      {showGrid && (
        <>
          <MovieGrid movies={movies} onSelect={handleSelectMovie} />
          {totalPages > 1 && (
            <ReactPaginate
              pageCount={totalPages}
              pageRangeDisplayed={5}
              marginPagesDisplayed={1}
              onPageChange={({ selected }) => setPage(selected + 1)}
              forcePage={page - 1}
              containerClassName={css.pagination}
              activeClassName={css.active}
              nextLabel="→"
              previousLabel="←"
            />
          )}
        </>
      )}
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={handleCloseModal} />
      )}
    </div>
  );
}
