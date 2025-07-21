import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header>
      <h1>🌟 Test de Personalidad</h1>
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/quiz">Cuestionario</Link>
      </nav>
    </header>
  );
}