const pasos = [
  { titulo: "Elige tu mueble", texto: "Mira las categorías y las fotos." },
  { titulo: "Cotiza por WhatsApp", texto: "Te damos el precio y resolvemos tus dudas." },
  { titulo: "Acuerda la entrega", texto: "Coordinamos contigo por WhatsApp cómo recibir tu mueble." },
];

export default function ComoComprar() {
  return (
    <section>
      <h2>¿Cómo comprar?</h2>
      <ol className="pasos">
        {pasos.map((p, i) => (
          <li key={p.titulo}>
            <span className="paso-numero">{i + 1}</span>
            <h3>{p.titulo}</h3>
            <p>{p.texto}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}