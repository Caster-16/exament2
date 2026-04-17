import "../styles/sport.css";

function Sport() {
  const productos = [
    { id: 1, nombre: "Zapatillas Basketball", precio: "S/190", img: "images/basket.jpg" },
    { id: 2, nombre: "Zapatillas Fútbol", precio: "S/120", img: "images/futbol.jpg" },
    { id: 3, nombre: "Zapatillas Tenis", precio: "S/110", img: "images/tenis.jpg"},
  ];

  return (
    <main className="productos">
      <h1>Zapatillas Sport</h1>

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

export default Sport;