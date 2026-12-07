import { Link } from "react-router-dom";

function MovieCard({ movie }) {

  return (
    <div className="movie-card">

      <img
        src={movie.image?.medium || "https://placehold.co/200x280?text=No+Image"}
        alt={movie.name}
      />

      <h3>{movie.name}</h3>

      <p>
        ⭐ Rating: {movie.rating?.average || "N/A"}
      </p>

      <Link to={`/movies/${movie.id}`} className="btn">
        View Movie
      </Link>

    </div>
  );
}

export default MovieCard;
