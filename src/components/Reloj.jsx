import { useState, useEffect } from "react";
//nosguiamos de la funcion de reloj de javascript que ya teniamos, adaptando a react
function Reloj() {
  const [hora, setHora] = useState("");

  useEffect(() => {
    function reloj() {
      const fecha = new Date();

      let horas = fecha.getHours();
      let minutos = fecha.getMinutes();
      let segundos = fecha.getSeconds();
      
      if (horas < 10) horas = "0" + horas;
      if (minutos < 10) minutos = "0" + minutos;
      if (segundos < 10) segundos = "0" + segundos;

      setHora(horas + ":" + minutos + ":" + segundos);
    }

    reloj(); // ejecutar una vez al inicio
    const intervalo = setInterval(reloj, 1000);

    return () => clearInterval(intervalo);
  }, []);

  return <h1 className="reloj">{hora}</h1>;
}

export default Reloj;
