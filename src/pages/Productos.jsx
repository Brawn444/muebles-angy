import TarjetaProducto from "../components/TarjetaProducto";
import { productos } from "../data/productos";

export default function Productos() {
  return (
    <main>
      <h2>Todos los productos</h2>
      <div className="rejilla">
        {productos.map((p) => (
          <TarjetaProducto key={p.id} producto={p} />
        ))}
      </div>
    </main>
  );
}