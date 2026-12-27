import { useState } from "react";
import { Link } from "react-router";
import { categorias } from "../data/productos";
import { local } from "../data/local";

export default function Encabezado() {
  const [abierto, setAbierto] = useState(false);
  const [expandidos, setExpandidos] = useState([]);

  const [oculto, setOculto] = useState(null);

  const cerrar = () => {
    setAbierto(false);
    setExpandidos([]);
    document.activeElement.blur();
  };

  const alternar = (id) => {
    setExpandidos((actual) =>
      actual.includes(id) ? actual.filter((x) => x !== id) : [...actual, id]
    );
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
              <li
                key={c.id}
                className={`${expandidos.includes(c.id) ? "expandido" : ""} ${oculto === c.id ? "oculto" : ""}`}
                onMouseLeave={() => setOculto(null)}
              >
                <Link to={`/categoria/${c.id}`} onClick={() => { cerrar(); setOculto(c.id); }}>{c.nombre}</Link>
                <button type="button" className="ver" onClick={() => alternar(c.id)}>
                  {expandidos.includes(c.id) ? "−" : "+"}
                </button>
                <ul className="submenu">
                  {c.subcategorias.map((s) => (
                    <li key={s.id}>
                      <Link to={`/categoria/${c.id}?tipo=${s.id}`} onClick={() => { cerrar(); setOculto(c.id); }}>{s.nombre}</Link>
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