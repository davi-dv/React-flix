import { Link } from "react-router-dom";
import "./header.css";

function Header() {
  return (
    <header>
      <Link to="/" className="logo">
        React Flix
      </Link>
      <Link to="/" className="favorites">
        Meus filmes
      </Link>
    </header>
  );
}

export default Header;
