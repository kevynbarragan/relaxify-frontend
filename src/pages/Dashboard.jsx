import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import CardMusica from "../components/CardMusica";

import "../styles/dashboard.css";

export default function Dashboard() {

  const navigate = useNavigate();

  const [usuario, setUsuario] = useState(null);
  const [favoritos, setFavoritos] = useState([]); // ⭐ NUEVO

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    // PERFIL
    fetch(`${import.meta.env.VITE_API_URL}/api/perfil`, {
      headers: {
        Authorization: "Bearer " + token,
      },
    })
      .then((res) => res.json())
      .then((data) => {

        if (data.usuario) {
          setUsuario(data.usuario);
        } else {
          navigate("/login");
        }

      })
      .catch(() => navigate("/login"));

    // ⭐ FAVORITOS
    fetch(`${import.meta.env.VITE_API_URL}/api/favoritos`, {
      headers: {
        Authorization: "Bearer " + token,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setFavoritos(data.favoritos || []);
      })
      .catch((err) => console.log(err));

  }, [navigate]);

  if (!usuario) {
    return <p className="dashboard-cargando">Cargando...</p>;
  }

  return (
    <>
      <Navbar />

      <div className="dashboard-container">

        <div className="dashboard-header">

          <h1 className="dashboard-titulo">
            Dashboard Relaxify
          </h1>

          <p className="dashboard-subtitulo">
            Bienvenido, <span>{usuario.correo}</span>
          </p>

        </div>

        <div className="dashboard-musica">

          <CardMusica
            titulo="Lluvia Relajante"
            imagen="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
            audio="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
            favoritos={favoritos}
          />

          <CardMusica
            titulo="Bosque Zen"
            imagen="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            audio="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
            favoritos={favoritos}
          />

          <CardMusica
            titulo="Olas del Mar"
            imagen="https://images.unsplash.com/photo-1500375592092-40eb2168fd21"
            audio="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
            favoritos={favoritos}
          />

          <CardMusica
            titulo="Noche Estrellada"
            imagen="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa"
            audio="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
            favoritos={favoritos}
          />

          <CardMusica
            titulo="Bosque Profundo"
            imagen="https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
            audio="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
            favoritos={favoritos}
          />

          <CardMusica
            titulo="Atardecer Dorado"
            imagen="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            audio="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
            favoritos={favoritos}
          />

        </div>

      </div>
    </>
  );
}