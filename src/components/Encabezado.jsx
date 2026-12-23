import { useState } from "react";
import { Link } from "react-router";
import { categorias } from "../data/productos";
import { local } from "../data/local";

export default function Encabezado() {
  const [abierto, setAbierto] = useState(false);
  const [expandido, setExpandido] = useState(null);

  const cerrar = () => {
    setAbierto(false);
    setExpandido(null);
    document.activeElement.blur();
  };

  return (
    <header>
      <p className="aviso">Escríbenos por WhatsApp para cotizar</p>
      <div className="barra">
        <Link to="/" className="logo" onClick={cerrar}>
          <img src="/imagenes/logo.png" alt={local.nombre} />
        </Link>
        <button className="boton-menu" onClick={() => setAbierto(!abierto)}>
          {abierto ? "Cerrar" : "Menú"}
        </button>
        <nav className={abierto ? "menu abierto" : "menu"}>
          <ul>
            {categorias.map((c) => (
              <li key={c.id} className={expandido === c.id ? "expandido" : ""}>
                <Link to={`/categoria/${c.id}`} onClick={cerrar}>{c.nombre}</Link>
                <button className="ver" onClick={() => setExpandido(expandido === c.id ? null : c.id)}>
                  {expandido === c.id ? "−" : "+"}
                </button>
                <ul className="submenu">
                  {c.subcategorias.map((s) => (
                    <li key={s.id}>
                      <Link to={`/categoria/${c.id}?tipo=${s.id}`} onClick={cerrar}>{s.nombre}</Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            <li><Link to="/contacto" onClick={cerrar}>Contacto</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}