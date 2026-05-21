import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");

    navigate("/login");
  };

  return (
    <nav className="navbar">

      <h2 className="logo">
        Relaxify
      </h2>

      <div className="nav-links">

        <Link
          to="/dashboard"
          className="nav-link"
        >
          Dashboard
        </Link>

        <Link
          to="/favoritos"
          className="nav-link"
        >
          Favoritos
        </Link>

        <Link
          to="/perfil"
          className="nav-link"
        >
          Perfil
        </Link>

      </div>

      <button
        onClick={logout}
        className="logout-btn"
      >
        Logout
      </button>

    </nav>
  );
}