import { Link } from "react-router";
import BotonWhatsApp from "./BotonWhatsApp";

export default function TarjetaProducto({ producto }) {
  const enlace = `/producto/${producto.id}`;
  return (
    <article className="tarjeta-producto">
      <Link to={enlace}>
        <img src={producto.fotos[0]} alt={producto.nombre} />
        <h3>{producto.nombre}</h3>
        <span className="ver-mas">Ver más fotos</span>
      </Link>
      <BotonWhatsApp texto="Cotizar" mensaje={`Hola, quiero cotizar: ${producto.nombre}`} />
    </article>
  );
}