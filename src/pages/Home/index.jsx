import { useEffect, useState } from "react";
import api from "../../services/api";
import { Link } from "react-router-dom";
import "./home.css";

function Home() {
  const [movies, setMovies] = useState([]);

  async function loadMovies() {
    const response = await api.get("movie/now_playing", {
      params: {
        api_key: "5037e0a5612ab2bad0407d96f5459b2a",
        language: "pt-BR",
        page: 1,
      },
    });
    console.log(response.data.results, "RESPONSE");
    if (response.data.results) {
      setMovies(response.data.results.slice(0, 10));
    }
  }

  useEffect(() => {
    loadMovies();
  }, []);

  return (
    <div className="container">
      <div className="movie-list">
        {movies.map((movie) => (
          <article key={movie.id}>
            <strong>{movie.title}</strong>
            <img
              src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
              alt={movie.title}
            />
            <Link to={`/movie/${movie.id}`}>Acessar</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
export default Home;
