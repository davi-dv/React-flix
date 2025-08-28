import "./error.css";
import { Link } from "react-router-dom";

function Error() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Página não encontrada!</h2>
      <Link to="/">Voltar para o ínicio.</Link>
    </div>
  );
}

export default Error;
