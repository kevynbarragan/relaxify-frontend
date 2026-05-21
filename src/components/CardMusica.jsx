import { useRef, useState, useEffect } from "react";
import "../styles/cardmusica.css";

export default function CardMusica({
  titulo,
  imagen,
  audio,
  favoritos = []
}) {

  const audioRef = useRef(null);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [favorito, setFavorito] = useState(false);

  // 🔥 sincronizar con backend
  useEffect(() => {

    const existe = favoritos.find(
      (f) => f.titulo === titulo
    );

    setFavorito(Boolean(existe));

  }, [favoritos, titulo]);

  // PLAY / PAUSE
  const toggleAudio = () => {

    if (!audioRef.current) {
      audioRef.current = new Audio(audio);
    }

    if (reproduciendo) {
      audioRef.current.pause();
      setReproduciendo(false);
    } else {
      audioRef.current.play();
      setReproduciendo(true);
    }
  };

  // FAVORITO TOGGLE (CORREGIDO)
  const toggleFavorito = async () => {

    const token = localStorage.getItem("token");

    try {

      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/favoritos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({
          titulo,
          artista: "Relaxify",
          url: audio,
        }),
      });

      const data = await res.json();

      alert(data.mensaje);

      // 🔥 FIX IMPORTANTE: lógica segura
      if (data.estado === "agregado") {
        setFavorito(true);
      } else if (data.estado === "eliminado") {
        setFavorito(false);
      } else {
        // fallback seguro (por si backend no responde bien)
        setFavorito(prev => !prev);
      }

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="musica-card">

      <img src={imagen} alt={titulo} className="musica-img" />

      <div className="musica-info">

        <h3 className="musica-titulo">{titulo}</h3>

        <div className="musica-buttons">

          <button className="musica-btn" onClick={toggleAudio}>
            {reproduciendo ? "⏸ Pausar" : "▶ Reproducir"}
          </button>

          <button className="musica-fav" onClick={toggleFavorito}>
            {favorito ? "💔" : "❤️"}
          </button>

        </div>

      </div>

    </div>
  );
}