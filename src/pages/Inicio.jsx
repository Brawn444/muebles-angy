import { Link } from "react-router";
import Aparecer from "../components/Aparecer";
import Banner from "../components/Banner";
import Beneficios from "../components/Beneficios";
import ComoComprar from "../components/ComoComprar";
import TarjetaCategoria from "../components/TarjetaCategoria";
import TarjetaProducto from "../components/TarjetaProducto";
import Promos from "../components/Promos";
import { categorias, productos } from "../data/productos";

export default function Inicio() {
  return (
    <main>
      <Banner />

      <Aparecer>
        <Beneficios />
      </Aparecer>

      <Aparecer>
        <h2>¿Qué estás buscando?</h2>
        <div className="rejilla">
          {categorias.map((c) => (
            <TarjetaCategoria key={c.id} categoria={c} />
          ))}
        </div>
      </Aparecer>

      <Aparecer>
        <h2>Destacados</h2>
        <div className="rejilla">
          {productos
            .filter((p) => p.destacado)
            .map((p) => (
              <TarjetaProducto key={p.id} producto={p} />
            ))}
        </div>
        <Link className="boton-ver-todo" to="/productos" onClick={() => window.scrollTo(0, 0)}>
          Ver todo
        </Link>
      </Aparecer>

      <Aparecer>
        <Promos />
      </Aparecer>

      <Aparecer>
        <ComoComprar />
      </Aparecer>
    </main>
  );
}