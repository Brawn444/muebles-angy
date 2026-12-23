const TELEFONO = "573005069268"; // cambia por el número de tu tío, con 57

export default function BotonWhatsApp({ mensaje, texto = "Cotizar por WhatsApp" }) {
  const enlace = `https://wa.me/${TELEFONO}?text=${encodeURIComponent(mensaje)}`;
  return (
    <a className="boton-whatsapp" href={enlace} target="_blank" rel="noreferrer">
      {texto}
    </a>
  );
}