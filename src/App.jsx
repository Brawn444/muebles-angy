import { BrowserRouter, Routes, Route } from "react-router";
import Encabezado from "./components/Encabezado";
import PiePagina from "./components/PiePagina";
import BotonFlotante from "./components/BotonFlotante";
import Inicio from "./pages/Inicio";
import Categoria from "./pages/Categoria";
import Contacto from "./pages/Contacto";
import Producto from "./pages/Producto";
import Productos from "./pages/Productos";

export default function App() {
  return (
    <BrowserRouter>
      <Encabezado />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/categoria/:id" element={<Categoria />} />
        <Route path="/producto/:id" element={<Producto />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="*" element={<main><h2>Página no encontrada</h2></main>} />
      </Routes>
      <PiePagina />
      <BotonFlotante />
    </BrowserRouter>
  );
}