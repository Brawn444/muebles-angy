import BotonWhatsApp from "../components/BotonWhatsApp";
import { local } from "../data/local";

export default function Contacto() {
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(local.direccion)}`;
  return (
    <main className="contacto">
      <h2>Contáctanos</h2>
      <p>{local.direccion}</p>
      <p><a href={mapa} target="_blank" rel="noreferrer">Ver en Google Maps</a></p>
      {local.horarios.map((h) => <p key={h}>{h}</p>)}
      <BotonWhatsApp mensaje="Hola, quiero más información" />
    </main>
  );
}