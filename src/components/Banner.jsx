import { useEffect, useRef, useState } from "react";
import BotonWhatsApp from "./BotonWhatsApp";

const fotos = [
  { src: "/imagenes/banner-sala.jpg", alt: "Sala con sofá en L y mesa de centro", enfoque: "74%" },
  { src: "/imagenes/banner-comedor.jpg", alt: "Comedor redondo de cuatro puestos", enfoque: "84%" },
  { src: "/imagenes/banner-alcoba.jpg", alt: "Alcoba con cama y nochero", enfoque: "87%" },
];

export default function Banner() {
  const [actual, setActual] = useState(0);
  const inicioToque = useRef(null);

  const ir = (n) => setActual((n + fotos.length) % fotos.length);

  // Cambia sola cada 6 segundos; si la pasas a mano, vuelve a contar
  useEffect(() => {
    const reloj = setTimeout(() => ir(actual + 1), 6000);
    return () => clearTimeout(reloj);
  }, [actual]);

  const soltar = (e) => {
    const distancia = e.changedTouches[0].clientX - inicioToque.current;
    if (Math.abs(distancia) > 50) ir(distancia < 0 ? actual + 1 : actual - 1);
  };

  return (
    <section className="banner">
      <div
        className="banner-fotos"
        onTouchStart={(e) => (inicioToque.current = e.touches[0].clientX)}
        onTouchEnd={soltar}
      >
        {fotos.map((f, i) => (
          <img
            key={f.src}
            src={f.src}
            alt={f.alt}
            className={i === actual ? "activa" : ""}
            style={{ objectPosition: `${f.enfoque} center` }}
          />
        ))}
        <button type="button" className="flecha anterior" onClick={() => ir(actual - 1)} aria-label="Foto anterior">‹</button>
        <button type="button" className="flecha siguiente" onClick={() => ir(actual + 1)} aria-label="Foto siguiente">›</button>
        <div className="puntos">
          {fotos.map((f, i) => (
            <button
              key={f.src}
              type="button"
              className={i === actual ? "activo" : ""}
              onClick={() => ir(i)}
              aria-label={`Ver foto ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="banner-texto">
        <h1>Muebles &amp; Decoraciones ANGY</h1>
        <p>Salas, comedores, alcobas y decoración</p>
        <BotonWhatsApp mensaje="Hola, quiero información sobre sus muebles" />
      </div>
    </section>
  );
}