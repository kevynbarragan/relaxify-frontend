import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import "../styles/perfil.css";

export default function Perfil() {

  const [usuario, setUsuario] = useState(null);
  const [nombre, setNombre] = useState("");
  const [foto, setFoto] = useState("");

  useEffect(() => {

    const data = JSON.parse(localStorage.getItem("usuario"));

    if (data) {
      setUsuario(data);
      setNombre(data.nombre || "");
      setFoto(data.foto || "");
    }

  }, []);

  const cambiarFoto = (e) => {

    const file = e.target.files[0];

    const reader = new FileReader();

    reader.onloadend = () => {
      setFoto(reader.result); // base64
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const guardarCambios = async () => {

    const token = localStorage.getItem("token");

    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/perfil`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token
      },
      body: JSON.stringify({
        nombre,
        foto
      })
    });

    const data = await res.json();

    alert("Perfil actualizado 🔥");

    localStorage.setItem("usuario", JSON.stringify(data.usuario));

    setUsuario(data.usuario);
  };

  if (!usuario) return <p>Cargando...</p>;

  return (
    <>
      <Navbar />

      <div className="perfil-container">

        <div className="perfil-card">

          <h1 className="perfil-titulo">Mi Perfil</h1>

          <div className="perfil-foto">

            {foto && (
              <img src={foto} alt="perfil" className="perfil-img" />
            )}

            <input type="file" onChange={cambiarFoto} />
          </div>

          <div className="perfil-info">

            <div className="perfil-item">
              <span>Nombre</span>

              <input
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </div>

            <div className="perfil-item">
              <span>Correo (no editable)</span>
              <p>{usuario.correo}</p>
            </div>

          </div>

          <button
            className="perfil-btn"
            onClick={guardarCambios}
          >
            Guardar cambios
          </button>

        </div>
      </div>
    </>
  );
}