/* Tipos y textos por defecto de la página de Concesionarias.
   Este archivo NO usa fs: lo pueden importar el servidor y la pantalla. */

export type Encabezado = {
  etiqueta: string;
  titulo: string;
  tituloDestacado: string;
  frase: string;
  botonTexto: string;
};

export type Contacto = {
  telefono: string;
  whatsapp: string;
  whatsappMensaje: string;
  email: string;
  direccion: string;
  horarios: string;
};

export type Redes = {
  whatsapp: string;
  instagram: string;
  facebook: string;
  tiktok: string;
  activas: string;
};

export type Pasos = {
  paso1Titulo: string;
  paso1Texto: string;
  paso2Titulo: string;
  paso2Texto: string;
  paso3Titulo: string;
  paso3Texto: string;
  paso4Titulo: string;
  paso4Texto: string;
};

export type Numeros = {
  horasTitulo: string;
  horasPie: string;
  dolaresTitulo: string;
  dolaresPie: string;
};

/* ---- Piezas nuevas: carrusel, video, tarjetas con foto, flotantes y estilo ---- */

export type Carrusel = {
  slide1Foto: string; slide1Titulo: string; slide1Frase: string; slide1Boton: string; slide1Enlace: string;
  slide2Foto: string; slide2Titulo: string; slide2Frase: string; slide2Boton: string; slide2Enlace: string;
  slide3Foto: string; slide3Titulo: string; slide3Frase: string; slide3Boton: string; slide3Enlace: string;
};

export type Video = {
  titulo: string;
  leyenda: string;
  enlace: string;
  botonTexto: string;
  botonEnlace: string;
};

export type Imagenes = {
  card1Foto: string; card1Titulo: string; card1Texto: string;
  card2Foto: string; card2Titulo: string; card2Texto: string;
  card3Foto: string; card3Titulo: string; card3Texto: string;
};

export type Flotantes = {
  llamada: string;
  asistente: string;
  whatsapp: string;
  mensajeAsistente: string;
};

export type Pie = {
  titulo: string;
  frase: string;
  copyright: string;
};

export type Estilo = {
  colorMarca: string;
  colorAcento: string;
  redondeo: string;
  animaciones: string;
};

export type Sitio = {
  encabezado: Encabezado;
  contacto: Contacto;
  redes: Redes;
  pasos: Pasos;
  numeros: Numeros;
  carrusel: Carrusel;
  video: Video;
  imagenes: Imagenes;
  flotantes: Flotantes;
  pie: Pie;
  estilo: Estilo;
};

const PASOS: Pasos = {
  paso1Titulo: "Tu agencia tiene web propia",
  paso1Texto: "Recibis una pagina web profesional con tu stock publicado y branding de tu concesionaria.",
  paso2Titulo: "Cotizacion con precios ML en tiempo real",
  paso2Texto: "El tasador se conecta a MercadoLibre y calcula el precio justo de cada vehiculo automaticamente.",
  paso3Titulo: "El Bot perfila al cliente y guarda datos",
  paso3Texto: "El bot de WhatsApp pregunta, califica y guarda toda la info del lead en tu panel de ventas.",
  paso4Titulo: "Tu equipo cierra la venta servida",
  paso4Texto:
    "Tu vendedor recibe el lead con nombre, presupuesto, auto de interes y datos de contacto. Solo queda cerrar.",
};

const NUMEROS: Numeros = {
  horasTitulo: "Horas ahorradas al mes",
  horasPie: "basado en 15 min por consulta",
  dolaresTitulo: "Dolares ahorrados al mes",
  dolaresPie: "equivalente en sueldo de atencion",
};

const CARRUSEL_WEB: Carrusel = {
  slide1Foto: "",
  slide1Titulo: "Tu stock en una web propia",
  slide1Frase: "Cargás cada auto una vez y aparece en tu vidriera, listo para mandar por WhatsApp.",
  slide1Boton: "Ver cómo funciona",
  slide1Enlace: "#como-funciona",
  slide2Foto: "",
  slide2Titulo: "Cotizá usados con precios reales",
  slide2Frase: "El tasador lee la competencia de Mercado Libre y te sugiere el precio justo de cada unidad.",
  slide2Boton: "Ver los planes",
  slide2Enlace: "#pricing",
  slide3Foto: "",
  slide3Titulo: "El bot atiende 24/7 y te deja el cliente servido",
  slide3Frase: "Pregunta qué busca y con cuánto cuenta, y deja los datos en tu panel de ventas.",
  slide3Boton: "Pedir el alta",
  slide3Enlace: "#contacto",
};

const VIDEO_WEB: Video = {
  titulo: "Mirá cómo atiende el bot",
  leyenda: "Una consulta real: el cliente pregunta, el bot busca en el catálogo y contesta con el precio.",
  enlace: "",
  botonTexto: "",
  botonEnlace: "",
};

const IMAGENES_WEB: Imagenes = {
  card1Foto: "",
  card1Titulo: "Para el salón",
  card1Texto: "Cada consulta queda anotada con el nombre, el teléfono y el auto que estaba mirando.",
  card2Foto: "",
  card2Titulo: "Para el vendedor",
  card2Texto: "Recibe el cliente ya perfilado y cierra la venta sin perseguir mensajes.",
  card3Foto: "",
  card3Titulo: "Para el dueño",
  card3Texto: "Ve qué se consulta, qué se vende y qué falta en el stock, en un solo panel.",
};

const FLOTANTES_WEB: Flotantes = {
  llamada: "si",
  asistente: "si",
  whatsapp: "si",
  mensajeAsistente: "Contame qué auto buscás y te ayudo a encontrarlo.",
};

const PIE_WEB: Pie = {
  titulo: "AutoIA",
  frase: "Inteligencia artificial para concesionarias automotor en Argentina. Web, cotizador y WhatsApp.",
  copyright: "Todos los derechos reservados.",
};

const ESTILO_WEB: Estilo = {
  colorMarca: "#2563EB",
  colorAcento: "#2496ED",
  redondeo: "16",
  animaciones: "si",
};

export const SITIO_POR_DEFECTO: Sitio = {
  encabezado: {
    etiqueta: "Potenciado por Inteligencia Artificial",
    titulo: "La web de tu concesionaria, atendida por",
    tituloDestacado: "Inteligencia Artificial.",
    frase:
      "Mostra tu stock, cotiza usados en tiempo real y deja que nuestro Bot de WhatsApp atienda a tus clientes 24/7.",
    botonTexto: "Pedir el alta",
  },
  contacto: {
    telefono: "379 403-0822",
    whatsapp: "5493794030822",
    whatsappMensaje: "Hola! Quiero consultar por el sistema para mi concesionaria",
    email: "servicios360corrientes05@gmail.com",
    direccion: "Corrientes, Argentina",
    horarios: "Lunes a viernes de 8 a 12 y de 16 a 20.",
  },
  redes: {
    whatsapp: "5493794030822",
    instagram: "https://www.instagram.com/arneaz90/",
    facebook: "https://www.facebook.com/profile.php?id=100063797205538",
    tiktok: "",
    activas: "whatsapp,instagram,facebook",
  },
  pasos: PASOS,
  numeros: NUMEROS,
  carrusel: CARRUSEL_WEB,
  video: VIDEO_WEB,
  imagenes: IMAGENES_WEB,
  flotantes: FLOTANTES_WEB,
  pie: PIE_WEB,
  estilo: ESTILO_WEB,
};

type ParcialSitio = {
  encabezado?: Partial<Encabezado> | null;
  contacto?: Partial<Contacto> | null;
  redes?: Partial<Redes> | null;
  pasos?: Partial<Pasos> | null;
  numeros?: Partial<Numeros> | null;
  carrusel?: Partial<Carrusel> | null;
  video?: Partial<Video> | null;
  imagenes?: Partial<Imagenes> | null;
  flotantes?: Partial<Flotantes> | null;
  pie?: Partial<Pie> | null;
  estilo?: Partial<Estilo> | null;
};

/* Una página guardada antes de que existiera una sección no rompe: se completa
   con el texto por defecto de esa sección. */
export function completarSitio(parcial: ParcialSitio | null | undefined): Sitio {
  const b = SITIO_POR_DEFECTO;
  const p = parcial ?? {};
  return {
    encabezado: { ...b.encabezado, ...(p.encabezado ?? {}) },
    contacto: { ...b.contacto, ...(p.contacto ?? {}) },
    redes: { ...b.redes, ...(p.redes ?? {}) },
    pasos: { ...b.pasos, ...(p.pasos ?? {}) },
    numeros: { ...b.numeros, ...(p.numeros ?? {}) },
    carrusel: { ...b.carrusel, ...(p.carrusel ?? {}) },
    video: { ...b.video, ...(p.video ?? {}) },
    imagenes: { ...b.imagenes, ...(p.imagenes ?? {}) },
    flotantes: { ...b.flotantes, ...(p.flotantes ?? {}) },
    pie: { ...b.pie, ...(p.pie ?? {}) },
    estilo: { ...b.estilo, ...(p.estilo ?? {}) },
  };
}
