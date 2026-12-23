import { local } from "../data/local";

export default function PiePagina() {
  return (
    <footer className="pie">
      <h3>{local.nombre}</h3>
      <p>{local.direccion}</p>
      {local.horarios.map((h) => <p key={h}>{h}</p>)}
      <div className="redes">
        <a href={local.facebook} target="_blank" rel="noreferrer">Facebook</a>
        <a href={local.instagram} target="_blank" rel="noreferrer">Instagram</a>
      </div>
    </footer>
  );
}