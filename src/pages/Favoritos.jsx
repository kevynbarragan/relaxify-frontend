import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import "../styles/favoritos.css";

export default function Favoritos() {

  const [favoritos, setFavoritos] = useState([]);

  useEffect(() => {

    const token = localStorage.getItem("token");

    fetch(`${import.meta.env.VITE_API_URL}/api/favoritos`, {
      headers: {
        Authorization: "Bearer " + token,
      },
    })
      .then(res => res.json())
      .then(data => {
        setFavoritos(data.favoritos || []);
      });

  }, []);

  return (
    <>
      <Navbar />

      <div className="favoritos-container">

        <div className="favoritos-card">

          <h1 className="favoritos-titulo">
            Favoritos ❤️
          </h1>

          {favoritos.length === 0 ? (
            <p className="favoritos-texto">
              No tienes canciones favoritas aún 🎵
            </p>
          ) : (
            <div className="favoritos-grid">

              {favoritos.map((item, index) => (
                <div key={index} className="favorito-item">

                  <div className="favorito-info">
                    <h3>{item.titulo}</h3>
                    <p>🎧 {item.artista}</p>
                  </div>

                  <audio controls src={item.url} />

                </div>
              ))}

            </div>
          )}

        </div>

      </div>
    </>
  );
}