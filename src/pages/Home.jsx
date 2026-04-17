//import { useState } from "react";
import { useState, useEffect } from "react";
import Reloj from "../components/Reloj";
import "../styles/home.css";


function Home() {
  
  const sport = [
    { id: 1, titulo: "Zapatillas Basketball", img: "images/basket.jpg", texto: "Diseñadas para máximo soporte y rebote en la cancha" },
    { id: 2, titulo: "Zapatillas Fútbol", img: "images/futbol.jpg", texto: "Agilidad y tracción superior para dominar el campo" },
    { id: 3, titulo: "Zapatillas Tenis", img: "images/tenis.jpg", texto: "Comodidad y precisión para cada golpe" },
  ];

  
  const outdoor = [
    { id: 4, titulo: "Botas Trekking", img: "images/trekking.jpg", texto: "Resistentes y cómodas para largas caminatas" },
    { id: 5, titulo: "Zapatillas Ciclismo", img: "images/ciclismo.jpg", texto: "Ligereza y firmeza para pedalea sin límites" },
    { id: 6, titulo: "Botas de Montaña", img: "images/montana.jpg", texto: "Protección y agarre en terrenos extremos" },
    ];

    //para el carrusel dapato el codgio del carrusel que ya teniamos 
  const imagenes = ["images/img1.jpg", "images/img2.jpg", "images/img3.jpg"];

  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndice((prev) => (prev + 1) % imagenes.length);
    }, 1000);

    return () => clearInterval(intervalo); // limpieza
  }, []);

  return (
    // para que todo sea un solo bloque uso <> </>
    <> 
    <header className="header">
        <div className="banner">
            <div className="carrusel">
            <img src={imagenes[indice]} alt="banner" />
            </div>
        </div>
        <div className="reloj-contenedor">
            <Reloj />
        </div>
    </header>
    
    <main className="main">
        <section>
            <h2>Sport</h2>
            <div className="grid">
            {sport.map((item) => (
                <div className="card" key={item.id}>
                    <img src={item.img} alt={item.titulo} />
                    <h3>{item.titulo}</h3>
                    <p>{item.texto}</p>
                </div>
            ))}
            </div>
      </section>

    
        <section>
            <h2>Outdoor</h2>
            <div className="grid">
            {outdoor.map((item) => (
                <div className="card" key={item.id}>
                    <img src={item.img} alt={item.titulo} />
                    <h3>{item.titulo}</h3>
                    <p>{item.texto}</p>
                </div>
            ))}
            </div>
        </section>
    </main>
    </>
  );
}

export default Home;