import { FaShieldAlt, FaStore, FaWhatsapp } from "react-icons/fa";

const beneficios = [
  { Icono: FaShieldAlt, titulo: "Hasta 5 años de garantía", texto: "Compra tus muebles con tranquilidad." },
  { Icono: FaWhatsapp, titulo: "Cotiza por WhatsApp", texto: "Escríbenos y te asesoramos." },
  { Icono: FaStore, titulo: "Tienda en Barranquilla", texto: "Ven a conocer los muebles." },
];

export default function Beneficios() {
  return (
    <ul className="beneficios">
      {beneficios.map(({ Icono, titulo, texto }) => (
        <li key={titulo}>
          <Icono className="beneficios-icono" />
          <div>
            <h3>{titulo}</h3>
            <p>{texto}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}