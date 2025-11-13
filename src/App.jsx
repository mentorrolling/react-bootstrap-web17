// Importamos React y los hooks useState y useEffect
import React, { useEffect, useState } from "react";
// Importamos el botón de Bootstrap (aunque en este ejemplo no se usa directamente)
import Button from "react-bootstrap/Button";
// Importamos los estilos personalizados
import "./css/app.css";

// Definimos el componente principal App
const App = () => {
  // Estado para el campo de nombre. Comienza con "Pablito"
  const [inputNombre, setInputNombre] = useState("Pablito");
  // Estado para el campo de correo. Comienza vacío
  const [inputCorreo, setInputCorreo] = useState("");
  // Estado para la lista de usuarios
  const [usuarios, setUsuarios] = useState([]);

  // useEffect se ejecuta cada vez que cambia la lista de usuarios
  // Guarda la lista de usuarios en el almacenamiento local del navegador
  useEffect(() => {
    localStorage.setItem("usuario", JSON.stringify(usuarios));
  }, [usuarios]);

  // Función que se ejecuta al enviar el formulario
  const submit = (e) => {
    e.preventDefault(); // Evita que la página se recargue

    // Agrega un nuevo usuario a la lista usando los valores de los campos
    setUsuarios([...usuarios, { nombre: inputNombre, correo: inputCorreo }]);
  };

  // El return define la estructura visual del componente (lo que se muestra en pantalla)
  return (
    <div className="container">
      {" "}
      {/* Contenedor principal de Bootstrap */}
      <div className="row">
        {" "}
        {/* Fila para el título */}
        <div className="col">
          <h1>Proyecto con Bootstrap </h1>
        </div>
      </div>
      <div className="row">
        {" "}
        {/* Fila para el formulario */}
        <div className="col-6">
          {/* Formulario para ingresar nombre y correo */}
          <form onSubmit={submit}>
            <div className="mb-3">
              <label>Nombre</label>
              {/* Campo de texto para el nombre */}
              <input
                type="text"
                className="form-control"
                value={inputNombre}
                onChange={(e) => setInputNombre(e.target.value)} // Actualiza el estado al escribir
              />
            </div>
            <div className="mb-3">
              <label>Correo</label>
              {/* Campo de texto para el correo */}
              <input
                type="email"
                className="form-control"
                value={inputCorreo}
                onChange={(e) => setInputCorreo(e.target.value)} // Actualiza el estado al escribir
              />
            </div>
            <div className="mt-3">
              {/* Botón para enviar el formulario */}
              <button className="btn btn-primary">Enviar</button>
            </div>
          </form>
        </div>
      </div>
      <div className="row mt-3">
        {" "}
        {/* Fila para mostrar el nombre ingresado */}
        <div className="col-6">
          <div className="card">
            {" "}
            {/* Tarjeta de Bootstrap */}
            {/* Muestra el nombre que se está escribiendo en el campo */}
            <p>{inputNombre}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Exportamos el componente para poder usarlo en otros archivos
export default App;
