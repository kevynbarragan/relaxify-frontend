import { useNavigate } from "react-router-dom";
import "../styles/inicio.css";

export default function Inicio() {

  const navigate = useNavigate();

  return (

    <div className="inicio-container">

      <div className="inicio-card">

        <h1 className="inicio-titulo">
          Relaxify 🎵
        </h1>

        <p className="inicio-subtitulo">
          Tu espacio de música relajante
        </p>

        <div className="inicio-botones">

          <button
            className="inicio-btn"
            onClick={() => navigate("/login")}
          >
            Iniciar sesión
          </button>

          <button
            className="inicio-btn inicio-btn-registro"
            onClick={() => navigate("/registro")}
          >
            Registrarse
          </button>

        </div>

      </div>

    </div>

  );

}