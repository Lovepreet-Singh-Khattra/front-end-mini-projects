import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">

      <h1>Welcome to Movie Explorer 🎬</h1>

      <p>
        Explore your favourite movies and discover something interesting.
      </p>

      <Link to="/movies" className="btn">
        Explore Movies
      </Link>

    </div>
  );
}

export default Home;
