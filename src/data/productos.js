export const categorias = [
  {
    id: "salas",
    nombre: "Salas",
    subcategorias: [
      { id: "juegos-sala", nombre: "Juegos completos" },
      { id: "sofas", nombre: "Sofás" },
      { id: "sofa-camas", nombre: "Sofá camas" },
      { id: "mesas-centro", nombre: "Mesas de centro" },
    ],
  },
  {
    id: "comedores",
    nombre: "Comedores",
    subcategorias: [
      { id: "juegos-comedor", nombre: "Juegos completos" },
      { id: "mesas", nombre: "Mesas" },
      { id: "sillas", nombre: "Sillas" },
    ],
  },
  {
    id: "alcobas",
    nombre: "Alcobas",
    subcategorias: [
      { id: "camas", nombre: "Camas" },
      { id: "somier-espaldar", nombre: "Somier y espaldar" },
      { id: "juegos-colchones", nombre: "Juegos de colchones" },
      { id: "nocheros", nombre: "Nocheros" },
    ],
  },
  {
    id: "decoracion",
    nombre: "Decoración",
    subcategorias: [
      { id: "cuadros", nombre: "Cuadros" },
      { id: "centros-mesa", nombre: "Centros de mesa" },
    ],
  },
];

export const productos = [
  { id: 1, nombre: "Juego de sala de ejemplo", categoria: "salas", subcategoria: "juegos-sala", precio: 1800000, imagen: "", destacado: true },
  { id: 2, nombre: "Juego de comedor de ejemplo", categoria: "comedores", subcategoria: "juegos-comedor", precio: 1200000, imagen: "", destacado: true },
  { id: 3, nombre: "Cama de ejemplo", categoria: "alcobas", subcategoria: "camas", precio: 900000, imagen: "", destacado: true },
  { id: 4, nombre: "Cuadro de ejemplo", categoria: "decoracion", subcategoria: "cuadros", precio: 120000, imagen: "", destacado: true },
];