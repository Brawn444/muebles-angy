import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import BotonWhatsApp from "../components/BotonWhatsApp";
import { productos } from "../data/productos";

export default function Producto() {
  const { id } = useParams();
  const [foto, setFoto] = useState(0);
  const producto = productos.find((p) => p.id === Number(id));

  // Al entrar a un producto, empieza arriba y con la primera foto
  useEffect(() => {
    window.scrollTo(0, 0);
    setFoto(0);
  }, [id]);

  if (!producto) return <main><h2>Este producto no existe</h2></main>;

  return (
    <main className="detalle">
      <div>
        <img className="detalle-foto" src={producto.fotos[foto] ?? producto.fotos[0]} alt={producto.nombre} />
        <div className="miniaturas">
          {producto.fotos.map((src, i) => (
            <button
              key={src}
              type="button"
              className={i === foto ? "activa" : ""}
              onClick={() => setFoto(i)}
              aria-label={`Ver foto ${i + 1}`}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      </div>
      <div className="detalle-info">
        <h1>{producto.nombre}</h1>
        <p>Escríbenos para cotizar y saber qué incluye.</p>
        <BotonWhatsApp texto="Cotizar por WhatsApp" mensaje={`Hola, quiero cotizar: ${producto.nombre}`} />
        <Link to={`/categoria/${producto.categoria}`} className="volver">← Ver más productos</Link>
      </div>
    </main>
  );
}