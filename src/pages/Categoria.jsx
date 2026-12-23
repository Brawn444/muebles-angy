import { Link, useParams, useSearchParams } from "react-router";
import TarjetaProducto from "../components/TarjetaProducto";
import { categorias, productos } from "../data/productos";

export default function Categoria() {
  const { id } = useParams();
  const [parametros] = useSearchParams();
  const tipo = parametros.get("tipo");
  const categoria = categorias.find((c) => c.id === id);

  if (!categoria) return <main><h2>Este apartado no existe</h2></main>;

  const lista = productos.filter(
    (p) => p.categoria === id && (!tipo || p.subcategoria === tipo)
  );

  return (
    <main>
      <h2>{categoria.nombre}</h2>
      <div className="filtros">
        <Link to={`/categoria/${id}`} className={!tipo ? "activo" : ""}>Todos</Link>
        {categoria.subcategorias.map((s) => (
          <Link key={s.id} to={`/categoria/${id}?tipo=${s.id}`} className={tipo === s.id ? "activo" : ""}>
            {s.nombre}
          </Link>
        ))}
      </div>
      {lista.length === 0 ? (
        <p className="vacio">Pronto tendremos productos aquí.</p>
      ) : (
        <div className="rejilla">
          {lista.map((p) => <TarjetaProducto key={p.id} producto={p} />)}
        </div>
      )}
    </main>
  );
}