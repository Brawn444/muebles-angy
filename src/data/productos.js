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
  {
    id: 1,
    nombre: "Cama con espaldar en arco",
    categoria: "alcobas",
    subcategoria: "camas",
    destacado: true,
    fotos: [
      "/imagenes/cama-arco-1.jpg",
      "/imagenes/cama-arco-4.jpg",
      "/imagenes/cama-arco-2.jpg",
      "/imagenes/cama-arco-3.jpg",
    ],
  },
  {
    id: 2,
    nombre: "Juego de sala azul",
    categoria: "salas",
    subcategoria: "juegos-sala",
    destacado: true,
    fotos: ["/imagenes/sala-azul-1.jpg", "/imagenes/sala-azul-2.jpg"],
  },
  {
    id: 3,
    nombre: "Comedor de 4 puestos",
    categoria: "comedores",
    subcategoria: "juegos-comedor",
    destacado: true,
    fotos: ["/imagenes/comedor-champana-1.jpg", "/imagenes/comedor-champana-2.jpg"],
  },
  {
    id: 4,
    nombre: "Comedor de madera de 4 puestos",
    categoria: "comedores",
    subcategoria: "juegos-comedor",
    destacado: true,
    fotos: ["/imagenes/comedor-madera-1.jpg", "/imagenes/comedor-madera-2.jpg"],
  },
  {
    id: 5,
    nombre: "Somier sencillo",
    categoria: "alcobas",
    subcategoria: "somier-espaldar",
    destacado: false,
    fotos: ["/imagenes/somier-sencillo-1.jpeg", "/imagenes/somier-sencillo-2.jpeg"],
  },
    {
    id: 6,
    nombre: "Juego de sala gris",
    categoria: "salas",
    subcategoria: "juegos-sala",
    destacado: true,
    fotos: ["/imagenes/sala-gris-1.jpeg", "/imagenes/sala-gris-2.jpeg"],
  },
    {
    id: 7,
    nombre: "Comedor cuadrado de 4 puestos",
    categoria: "comedores",
    subcategoria: "juegos-comedor",
    destacado: false,
    fotos: ["/imagenes/comedor-cuadrado-1.jpeg", "/imagenes/comedor-cuadrado-2.jpeg"],
  },
    {
    id: 8,
    nombre: "Comedor ovalado de 4 puestos",
    categoria: "comedores",
    subcategoria: "juegos-comedor",
    destacado: false,
    fotos: ["/imagenes/comedor-ovalado-1.jpeg", "/imagenes/comedor-ovalado-2.jpeg"],
  },
    {
    id: 9,
    nombre: "Mesa de noche champaña",
    categoria: "alcobas",
    subcategoria: "nocheros",
    destacado: false,
    fotos: ["/imagenes/nochero-champana-1.jpeg", "/imagenes/nochero-champana-2.jpeg"],
  },
];