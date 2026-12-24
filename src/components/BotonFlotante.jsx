import { FaWhatsapp } from "react-icons/fa";
import "./BotonFlotante.css";

const TELEFONO = "573005069268";
const MENSAJE = "Hola, vi la página y quiero más información";

export default function BotonFlotante() {
  return (
    <a
      className="boton-flotante"
      href={`https://wa.me/${TELEFONO}?text=${encodeURIComponent(MENSAJE)}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Escríbenos por WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
}