import { FaClock, FaFacebookF, FaInstagram, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import BotonWhatsApp from "../components/BotonWhatsApp";
import { local } from "../data/local";

export default function Contacto() {
  const direccion = encodeURIComponent(local.direccion);
  const comoLlegar = `https://www.google.com/maps/search/?api=1&query=${direccion}`;

  return (
    <main className="contacto">
      <h2>Contáctanos</h2>
      <p className="contacto-intro">Escríbenos o visítanos, con gusto te asesoramos.</p>

      <div className="contacto-tarjetas">
        <section>
          <FaWhatsapp className="contacto-icono" />
          <h3>WhatsApp</h3>
          <p>Cotiza tus muebles directamente con nosotros.</p>
          <BotonWhatsApp texto="Escribir ahora" mensaje="Hola, quiero más información" />
        </section>

        <section>
          <FaMapMarkerAlt className="contacto-icono" />
          <h3>Dirección</h3>
          <p>{local.direccion}</p>
          <a className="contacto-enlace" href={comoLlegar} target="_blank" rel="noreferrer">Cómo llegar</a>
        </section>

        <section>
          <FaClock className="contacto-icono" />
          <h3>Horarios</h3>
          {local.horarios.map((h) => <p key={h}>{h}</p>)}
        </section>
      </div>

      <iframe
        className="contacto-mapa"
        title="Ubicación de la tienda"
        src={`https://www.google.com/maps?q=${direccion}&output=embed`}
        loading="lazy"
      />

      <div className="contacto-redes">
        <span>Síguenos:</span>
        <a href={local.facebook} target="_blank" rel="noreferrer"><FaFacebookF /> Facebook</a>
        <a href={local.instagram} target="_blank" rel="noreferrer"><FaInstagram /> Instagram</a>
      </div>
    </main>
  );
}