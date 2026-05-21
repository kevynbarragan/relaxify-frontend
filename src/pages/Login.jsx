import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function Login() {

  const navigate = useNavigate();

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [usuario, setUsuario] = useState(null);

  const login = async () => {

    try {

      setMensaje("Conectando...");

      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/login`, {
          method:"POST",
          headers:{
            "Content-Type":"application/json",
          },
          body:JSON.stringify({
            correo,
            password
          })
        }
      );

      const data = await res.json();

      if(data.token){

        localStorage.setItem(
          "token",
          data.token
        );

        localStorage.setItem(
          "usuario",
          JSON.stringify(
            data.usuario
          )
        );

        setUsuario(
          data.usuario
        );

        setMensaje(
          "Login exitoso 🔥"
        );

        setTimeout(()=>{

          navigate(
            "/dashboard"
          );

        },1000);

      }

      else{

        setMensaje(
          data.mensaje ||
          "Error login"
        );

      }

    }

    catch(error){

      console.log(error);

      setMensaje(
        "Error conectando backend"
      );

    }

  };

return(

<div className="login-container">

<div className="login-card">

<h1 className="login-titulo">
Relaxify
</h1>

<p className="login-subtitulo">
Bienvenido nuevamente
</p>

<input
className="login-input"
type="text"
placeholder="Correo"
value={correo}
onChange={(e)=>
setCorreo(
e.target.value
)}
/>

<input
className="login-input"
type="password"
placeholder="Contraseña"
value={password}
onChange={(e)=>
setPassword(
e.target.value
)}
/>

<button
className="login-btn"
onClick={login}
>
Iniciar sesión
</button>

<button
className="login-crear-btn"
onClick={()=>
navigate(
"/registro"
)}
>
Crear cuenta
</button>

<button
className="login-volver-btn"
onClick={()=>
navigate("/")
}
>
Volver al inicio
</button>

<p className="login-mensaje">
{mensaje}
</p>

{usuario && (

<div className="login-usuario">

<h2>
Dashboard
</h2>

<p>
{usuario.nombre}
</p>

<p>
{usuario.correo}
</p>

</div>

)}

</div>

</div>

);

}