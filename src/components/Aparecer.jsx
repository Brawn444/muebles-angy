import { useEffect, useRef, useState } from "react";

// Muestra su contenido con un movimiento suave cuando aparece en pantalla
export default function Aparecer({ children }) {
  const caja = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true);
          observador.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observador.observe(caja.current);
    return () => observador.disconnect();
  }, []);

  return (
    <div ref={caja} className={visible ? "aparecer visible" : "aparecer"}>
      {children}
    </div>
  );
}