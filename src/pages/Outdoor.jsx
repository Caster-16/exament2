import "../styles/outdoor.css";

function Outdoor() {
  const productos = [
    { id: 1, nombre: "Botas Trekking", precio: "S/190", img: "images/trekking.jpg" },
    { id: 2, nombre: "Zapatillas Ciclismo", precio: "S/200", img: "images/ciclismo.jpg" },
    { id: 3, nombre: "Botas de Montaña", precio: "S/150", img: "images/montana.jpg" },
  ];

  return (
    <main className="productos">
      <h1>Zapatillas Outdoor</h1>

      <div className="grid">
        {productos.map((p) => (
          <div className="card" key={p.id}>
            <img src={p.img} alt={p.nombre} />
            <h3>{p.nombre}</h3>
            <p>{p.precio}</p>
            <button>Agregar</button>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Outdoor;