import BotonWhatsApp from "./BotonWhatsApp";

export default function TarjetaProducto({ producto }) {
  return (
    <article className="tarjeta-producto">
      {producto.imagen ? (
        <img src={producto.imagen} alt={producto.nombre} />
      ) : (
        <div className="sin-foto">Foto pendiente</div>
      )}
      <h3>{producto.nombre}</h3>
      <p>${producto.precio.toLocaleString("es-CO")}</p>
      <BotonWhatsApp mensaje={`Hola, me interesa: ${producto.nombre}`} />
    </article>
  );
}