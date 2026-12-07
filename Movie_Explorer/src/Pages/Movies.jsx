import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

function Movies() {

  const [search, setSearch] = useState("the boys");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function searchMovies(value) {

    if (!value.trim()) {
      setMovies([]);
      setError("Please enter a movie name.");
      return;
    }

    setLoading(true);
    setError("");

    fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(value)}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Something went wrong.");
        }

        return response.json();
      })
      .then((data) => {
        const results = data.map((item) => item.show);

        setMovies(results);

        if (results.length === 0) {
          setError("No movies found.");
        }
      })
      .catch(() => {
        setMovies([]);
        setError("Unable to fetch movies. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });

  }

  useEffect(() => {
    searchMovies("the boys");
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    searchMovies(search);
  }

  return (
    <div className="movies">

      <h1>Search Movies</h1>

      <form className="search-box" onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter movie name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button type="submit">
          Search
        </button>

      </form>

      {loading && <h3>Loading...</h3>}

      {error && <p className="message">{error}</p>}

      <div className="movie-container">

        {!loading && movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))}

      </div>

    </div>
  );
}

export default Movies;
