import { useEffect, useState } from "react";
import "./movieFavorites.css";
import { Link } from "react-router-dom";

function MovieFavorites() {
  const [moviesSaved, setMoviesSaved] = useState([]);

  function loadMovieFromStorage() {
    const movies = localStorage.getItem("@reactflix");
    setMoviesSaved(JSON.parse(movies) || []);
  }

  useEffect(() => {
    loadMovieFromStorage();
  }, []);

  return (
    <div className="my-movies">
      <h1>Meus filmes</h1>
      <ul>
        {moviesSaved.map((movie) => {
          return (
            <li key={movie.id}>
              <span>{movie.title}</span>
              <div>
                <Link to={`/movie/${movie.id}`}>Ver detalhes</Link>
                <button>Excluir</button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
export default MovieFavorites;
