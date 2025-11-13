import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import "./css/app.css";

const App = () => {
  const [inputNombre, setInputNombre] = useState("Pablito");
  const [inputCorreo, setInputCorreo] = useState("");
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    localStorage.setItem("usuario", JSON.stringify(usuarios));
  }, [usuarios]);

  const submit = (e) => {
    e.preventDefault();

    setUsuarios([...usuarios, { nombre: inputNombre, correo: inputCorreo }]);
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col">
          <h1>Proyecto con Bootstrap </h1>
        </div>
      </div>
      <div className="row">
        <div className="col-6">
          <form onSubmit={submit}>
            <div className="mb-3">
              <label>Nombre</label>
              <input
                type="text"
                className="form-control"
                value={inputNombre}
                onChange={(e) => setInputNombre(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label>Correo</label>
              <input
                type="email"
                className="form-control"
                value={inputCorreo}
                onChange={(e) => setInputCorreo(e.target.value)}
              />
            </div>
            <div className="mt-3">
              <button className="btn btn-primary">Enviar</button>
            </div>
          </form>
        </div>
      </div>
      <div className="row mt-3">
        <div className="col-6">
          <div className="card">
            <p>{inputNombre}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
