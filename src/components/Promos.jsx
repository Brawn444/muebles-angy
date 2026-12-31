import { Link } from "react-router";

export default function Promos() {
  const plan = `https://wa.me/573005069268?text=${encodeURIComponent("Hola, quiero información sobre el plan separe")}`;

  return (
    <section className="promos">
      <a className="promo promo-grande" href={plan} target="_blank" rel="noreferrer">
        <img src="/imagenes/promo-sala.jpeg" alt="" />
        <div>
          <h3>Llévalo con plan separe</h3>
          <span>Saber más</span>
        </div>
      </a>
      <Link className="promo" to="/categoria/comedores" onClick={() => window.scrollTo(0, 0)}>
        <img src="/imagenes/promo-comedor.jpeg" alt="" />
        <div>
          <h3>Comedores para tu hogar</h3>
          <span>Ver comedores</span>
        </div>
      </Link>
      <Link className="promo" to="/contacto" onClick={() => window.scrollTo(0, 0)}>
        <img src="/imagenes/promo-contacto.jpeg" alt="" />
        <div>
          <h3>Medios de pago y contacto</h3>
          <span>Revisar</span>
        </div>
      </Link>
    </section>
  );
}