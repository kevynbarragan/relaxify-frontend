import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/registro.css";

export default function Registro() {

  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  const registrar = async () => {

  try {

    setMensaje("Registrando...");

    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/registro`,
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json",
        },
        body:JSON.stringify({
          nombre,
          correo,
          password
        })
      }
    );

    const data = await res.json();

    console.log(data);

    // mostrar mensaje real backend
    setMensaje(
      data.mensaje
    );


    // SOLO si se registró correctamente
    if(
      data.mensaje ===
      "Usuario registrado 🔥"
    ){

      localStorage.setItem(
        "correoVerificacion",
        correo
      );

      setTimeout(()=>{

        navigate(
          "/verificar"
        );

      },1500);

    }

  }

  catch(error){

    console.log(error);

    setMensaje(
      "Error registrando"
    );

  }

};

  return (

<div className="registro-container">

<div className="registro-card">

<h1 className="registro-titulo">
Relaxify
</h1>

<p className="registro-subtitulo">
Crea tu cuenta y comienza a relajarte
</p>

<input
className="registro-input"
type="text"
placeholder="Nombre"
value={nombre}
onChange={(e)=>
setNombre(e.target.value)
}
/>

<input
className="registro-input"
type="text"
placeholder="Correo"
value={correo}
onChange={(e)=>
setCorreo(e.target.value)
}
/>

<input
className="registro-input"
type="password"
placeholder="Contraseña"
value={password}
onChange={(e)=>
setPassword(e.target.value)
}
/>

<button
className="registro-btn"
onClick={registrar}
>
Registrarse
</button>


<button
className="registro-login-btn"
onClick={() => navigate("/login")}
>
Ya tengo cuenta
</button>

<p className="registro-mensaje">
{mensaje}
</p>

</div>

</div>

);

}