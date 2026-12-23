import BotonWhatsApp from "./BotonWhatsApp";

export default function Banner() {
  return (
    <section className="banner">
      <h1>Muebles para cada espacio de tu casa</h1>
      <p>Salas, comedores, alcobas y decoración</p>
      <BotonWhatsApp mensaje="Hola, quiero información sobre sus muebles" />
    </section>
  );
}