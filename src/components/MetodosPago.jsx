import { useState } from "react";

const medios = [
  { nombre: "Mastercard", logo: "mastercard" },
  { nombre: "Visa", logo: "visa" },
  { nombre: "Nequi", logo: "nequi" },
  { nombre: "Addi", logo: "addi" },
];

// Muestra el logo; si el archivo todavía no existe, muestra el nombre
function Medio({ nombre, logo }) {
  const [sinLogo, setSinLogo] = useState(false);
  return (
    <li>
      {sinLogo ? (
        nombre
      ) : (
        <img src={`/imagenes/pagos/${logo}.png`} alt={nombre} onError={() => setSinLogo(true)} />
      )}
    </li>
  );
}

export default function MetodosPago() {
  return (
    <div className="pagos">
      <h4>Medios de pago y plan separe</h4>
      <ul>
        {medios.map((m) => <Medio key={m.logo} {...m} />)}
      </ul>
    </div>
  );
}