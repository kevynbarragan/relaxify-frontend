import { useState }
from "react";

import { useNavigate }
from "react-router-dom";

import "../styles/verificar.css";

export default function Verificar() {

const navigate =
useNavigate();

const [correo,setCorreo] =
useState(

localStorage.getItem(
"correoVerificacion"
) || ""

);

const [codigo,setCodigo] =
useState("");

const [mensaje,setMensaje] =
useState("");

const verificar = async()=>{

try{

const res = await fetch(`${import.meta.env.VITE_API_URL}/api/verificar`,

{

method:"POST",

headers:{
"Content-Type":
"application/json",
},

body:JSON.stringify({

correo,
codigo,

}),

}

);

const data =
await res.json();

setMensaje(
data.mensaje
);

if(

data.mensaje ===
"Cuenta verificada 🔥"

){

setTimeout(()=>{

navigate(
"/login"
);

},1500);

}

}

catch(error){

console.log(error);

setMensaje(
"Error verificando"
);

}

};


return(

<div className="verificar-container">

<div className="verificar-card">

<h1 className="verificar-titulo">

Verificar cuenta

</h1>

<p className="verificar-subtitulo">

Revisa tu correo y escribe el código recibido

</p>

<input
className="verificar-input"
type="email"
placeholder="Correo"
value={correo}
onChange={(e)=>
setCorreo(
e.target.value
)}
/>

<input
className="verificar-input"
type="text"
placeholder="Código Gmail"
value={codigo}
onChange={(e)=>
setCodigo(
e.target.value
)}
/>

<button
className="verificar-btn"
onClick={verificar}
>

Verificar

</button>

<p className="verificar-mensaje">

{mensaje}

</p>

</div>

</div>

);

}