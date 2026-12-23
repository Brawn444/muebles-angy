import { Link } from "react-router";

export default function TarjetaCategoria({ categoria }) {
  return (
    <Link to={`/categoria/${categoria.id}`} className="tarjeta-categoria">
      {categoria.nombre}
    </Link>
  );
}