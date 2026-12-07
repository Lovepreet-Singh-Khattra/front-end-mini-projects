import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function MovieDetails() {

  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    setMovie(null);
    setLoading(true);
    setError("");

    fetch(`https://api.tvmaze.com/shows/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Movie not found.");
        }

        return response.json();
      })
      .then((data) => {
        setMovie(data);
      })
      .catch(() => {
        setError("Unable to load movie details.");
      })
      .finally(() => {
        setLoading(false);
      });

  }, [id]);

  if (loading) {
    return <h2 className="message">Loading...</h2>;
  }

  if (error) {
    return (
      <div className="message">
        <h2>{error}</h2>
        <Link to="/movies" className="btn">
          Back to Movies
        </Link>
      </div>
    );
  }

  return (
    <div className="movie-details">

      <img
        src={movie.image?.original || "https://placehold.co/300x400?text=No+Image"}
        alt={movie.name}
      />

      <div className="details-info">

        <h1>{movie.name}</h1>

        <p>
          ⭐ Rating: {movie.rating?.average || "N/A"}
        </p>

        <p>
          Language: {movie.language || "N/A"}
        </p>

        <p>
          Genre: {movie.genres?.join(", ") || "N/A"}
        </p>

        <p>
          Status: {movie.status || "N/A"}
        </p>

        <h3>Summary</h3>

        <p>
          {movie.summary
            ? movie.summary.replace(/<[^>]*>/g, "")
            : "No summary available."}
        </p>

        <Link to="/movies" className="btn">
          Back to Movies
        </Link>

      </div>

    </div>
  );
}

export default MovieDetails;
