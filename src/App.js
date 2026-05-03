import React, { useState } from 'react';
import './App.css';

function App() {
  const [logged, setLogged] = useState(false);
  const [productos, setProductos] = useState([
    { nombre: "Arroz", cantidad: 10 },
    { nombre: "Leche", cantidad: 5 }
  ]);

  const [nuevo, setNuevo] = useState({ nombre: "", cantidad: "" });

  if (!logged) {
    return (
      <div className="container">
        <div className="card">
          <h2>Login AppEat</h2>
          <input placeholder="Email" />
          <input placeholder="Contraseña" type="password" />
          <button onClick={() => setLogged(true)}>Ingresar</button>
        </div>
      </div>
    );
  }

  const agregarProducto = () => {
    if (!nuevo.nombre || !nuevo.cantidad) return;

    setProductos([...productos, nuevo]);
    setNuevo({ nombre: "", cantidad: "" });
  };

  return (
    <div className="container">
      
      <div className="card">
        <h2>Productos disponibles</h2>
        <ul>
          {productos.map((p, i) => (
            <li key={i}>
              {p.nombre} - {p.cantidad}
            </li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h3>Agregar producto</h3>
        <input
          placeholder="Nombre"
          value={nuevo.nombre}
          onChange={e => setNuevo({ ...nuevo, nombre: e.target.value })}
        />
        <input
          placeholder="Cantidad"
          value={nuevo.cantidad}
          onChange={e => setNuevo({ ...nuevo, cantidad: e.target.value })}
        />
        <button onClick={agregarProducto}>Guardar</button>
      </div>

    </div>
  );
}

export default App;