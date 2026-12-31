import { useState } from "react";
import { Link } from "react-router";
import { categorias, productos } from "../data/productos";
import { local } from "../data/local";

const mensajes = [
  "Escríbenos por WhatsApp para cotizar",
  local.direccion,
  ...local.horarios,
];

export default function Encabezado() {
  const [abierto, setAbierto] = useState(false);
  const [expandidos, setExpandidos] = useState([]);
  const [oculto, setOculto] = useState(null);
  const [vista, setVista] = useState(null);

  // Primera foto del primer producto de esa opción (si hay)
  const fotoDe = (categoria, tipo) =>
    productos.find((p) => p.categoria === categoria && p.subcategoria === tipo)?.fotos[0];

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
      <div className="aviso">
        <div className="aviso-pista">
          {[0, 1].map((copia) => (
            <div key={copia} className="aviso-grupo" aria-hidden={copia === 1}>
              {mensajes.map((m) => <span key={m}>{m}</span>)}
            </div>
          ))}
        </div>
      </div>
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
                onMouseLeave={() => { setOculto(null); setVista(null); }}
              >
                <Link to={`/categoria/${c.id}`} onClick={() => { cerrar(); setOculto(c.id); }}>{c.nombre}</Link>
                <button type="button" className="ver" onClick={() => alternar(c.id)}>
                  {expandidos.includes(c.id) ? "−" : "+"}
                </button>
                <ul className="submenu">
                  {c.subcategorias.map((s) => (
                    <li key={s.id} onMouseEnter={() => setVista({ categoria: c.id, foto: fotoDe(c.id, s.id) })}>
                      <Link to={`/categoria/${c.id}?tipo=${s.id}`} onClick={() => { cerrar(); setOculto(c.id); }}>{s.nombre}</Link>
                    </li>
                  ))}
                  <li className="ver-todo">
                    <Link to={`/categoria/${c.id}`} onClick={() => { cerrar(); setOculto(c.id); }}>Ver todo {c.nombre} →</Link>
                  </li>
                  <li className="vista-previa" aria-hidden="true">
                    <img src={(vista?.categoria === c.id && vista.foto) || `/imagenes/categoria-${c.id}.jpg`} alt="" />
                    <span>{c.nombre}</span>
                  </li>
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