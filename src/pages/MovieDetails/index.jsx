import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";
import "./movie-details.css";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState({});
  const [loading, setLoading] = useState(true);

  async function loadMovieById() {
    try {
      const response = await api.get(`/movie/${id}`, {
        params: {
          api_key: "5037e0a5612ab2bad0407d96f5459b2a",
          language: "pt-BR",
        },
      });
      setMovie(response?.data);
    } catch (error) {
      navigate("/", { replace: true });
      return;
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMovieById();
  }, []);

  if (loading) {
    return (
      <div>
        <h1>Carregando detalhes...</h1>
      </div>
    );
  }

  function saveMovie() {
    const movies = localStorage.getItem("@reactflix");
    let moviesSaved = JSON.parse(movies) || [];

    const hasMovie = moviesSaved.some(
      (movieCurrent) => movieCurrent.id === movie.id
    );

    if (hasMovie) {
      alert("Esse filme já está salvo!");
      return;
    }
    moviesSaved.push(movie);
    localStorage.setItem("@reactflix", JSON.stringify(moviesSaved));
    alert("Filme salvo com sucesso!");
  }

  return (
    <div className="movie-info">
      <h1>{movie.title}</h1>
      <img
        src={`https://image.tmdb.org/t/p/original/${movie.backdrop_path}`}
        alt={movie.title}
      />
      <h3>Sinopse</h3>
      <span>{movie.overview}</span>
      <strong>Avaliação: {movie.vote_average}</strong>

      <div className="area-buttons">
        <button onClick={() => saveMovie()}>Salvar</button>
        <button>
          <a
            href={`https://www.youtube.com/results?search_query=${movie.title} Trailer`}
            target="blank"
            rel="external"
          >
            Trailer
          </a>
        </button>
      </div>
    </div>
  );
}
export default MovieDetails;
