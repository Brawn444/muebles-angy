import { Link } from "react-router";

export default function TarjetaCategoria({ categoria }) {
  return (
    <Link to={`/categoria/${categoria.id}`} className="tarjeta-categoria">
      <div className="categoria-foto">
        <img src={`/imagenes/categoria-${categoria.id}.jpg`} alt="" />
      </div>
      <span>{categoria.nombre}</span>
    </Link>
  );
}