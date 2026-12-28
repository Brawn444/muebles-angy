import { Link } from "react-router";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { categorias } from "../data/productos";
import { local } from "../data/local";
import MetodosPago from "./MetodosPago";

export default function PiePagina() {
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(local.direccion)}`;
  const redes = [
    { nombre: "Facebook", url: local.facebook, Icono: FaFacebookF },
    { nombre: "Instagram", url: local.instagram, Icono: FaInstagram },
    { nombre: "WhatsApp", url: "https://wa.me/573005069268", Icono: FaWhatsapp },
  ];

  return (
    <footer className="pie">
      <div className="pie-columnas">
        <div>
          <h3>{local.nombre}</h3>
          <p>Salas, comedores, alcobas y decoración para tu hogar.</p>
          <div className="redes">
            {redes.map(({ nombre, url, Icono }) => (
              <a key={nombre} href={url} target="_blank" rel="noreferrer" aria-label={nombre}>
                <Icono />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4>Categorías</h4>
          <ul>
            {categorias.map((c) => (
              <li key={c.id}>
                <Link to={`/categoria/${c.id}`} onClick={() => window.scrollTo(0, 0)}>{c.nombre}</Link>
              </li>
            ))}
            <li><Link to="/contacto" onClick={() => window.scrollTo(0, 0)}>Contacto</Link></li>
          </ul>
        </div>

        <div>
          <h4>Horarios</h4>
          {local.horarios.map((h) => <p key={h}>{h}</p>)}
        </div>

        <div>
          <h4>Visítanos</h4>
          <p>{local.direccion}</p>
          <p><a href={mapa} target="_blank" rel="noreferrer">Ver en Google Maps</a></p>
        </div>
      </div>
      <MetodosPago />
      <p className="pie-final">© {new Date().getFullYear()} {local.nombre}</p>
    </footer>
  );
}