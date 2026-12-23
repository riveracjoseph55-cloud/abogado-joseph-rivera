export type FotoEalde = {
  src: string;
  titulo: string;
  alt: string;
  posicion?: string;
};

const ruta = "/images/atestados/ealde";

export const RC_EALDE = {
  id: "graduacion-ealde-madrid",
  anio: "2026",
  escuela: "EALDE Business School",
  maestria: "Máster en Compliance, Fraude y Blanqueo",
  especialidad: "Gestión de Riesgos",
  ubicacion: "Madrid, España",
  portada: {
    src: `${ruta}/portada.webp`,
    titulo: "EALDE Business School, Madrid",
    alt: "Joseph Rivera Cheves junto al cartel de la Semana Presencial de Desarrollo Directivo de EALDE en Madrid",
  },
  video: {
    src: "/videos/atestados/graduacion-ealde-2026.mp4",
    poster: `${ruta}/entrega.webp`,
    titulo: "Entrega del título a Joseph Rivera Cheves en EALDE Business School",
  },
};

// El orden de esta lista determina el recorrido del diario y su numeración.
type Entrada = FotoEalde & { video?: { src: string; duracion: string } };
export const RC_DIARIO_EALDE: Entrada[] = [
  {
    src: `${ruta}/acreditacion.webp`,
    titulo: "Acreditación",
    alt: "Acreditación de Joseph Rivera Cheves en EALDE con la bandera de Costa Rica",
    posicion: "50% 45%",
  },
  {
    src: `${ruta}/primera-jornada.webp`,
    titulo: "Primera jornada",
    alt: "Joseph muestra su acreditación al inicio de la semana presencial en Madrid",
    posicion: "50% 0%",
  },
  {
    src: `${ruta}/aula.webp`,
    titulo: "Sesiones de trabajo",
    alt: "Participantes en la sesión de EALDE sobre marca personal y habilidades de liderazgo",
    posicion: "50% 81%",
  },
  {
    src: `${ruta}/participantes.webp`,
    titulo: "Entre participantes",
    alt: "Joseph y una participante con sus acreditaciones junto a la entrada del aula",
  },
  {
    src: `${ruta}/marca-personal.webp`,
    titulo: "Marca personal",
    alt: "Joseph junto a otro asistente con un ejemplar del libro Marca personal sin postureo",
    posicion: "50% 38%",
  },
  {
    src: `${ruta}/encuentro.webp`,
    titulo: "Encuentro en Madrid",
    alt: "Autorretrato de Joseph junto a otro participante durante la semana en Madrid",
  },
  {
    src: `${ruta}/video-segundo-dia.webp`,
    titulo: "Segundo día en EALDE",
    alt: "Vista desde el público de la presentación de EALDE en Madrid",
    video: { src: "/videos/atestados/segundo-dia.mp4", duracion: "0:25" },
  },
  {
    src: `${ruta}/video-semana-presencial.webp`,
    titulo: "Desarrollo directivo",
    alt: "Una de las ponencias de la semana presencial en Madrid",
    video: { src: "/videos/atestados/semana-presencial.mp4", duracion: "0:08" },
  },
  {
    src: `${ruta}/madrid.webp`,
    titulo: "EALDE Business School",
    alt: "Joseph Rivera Cheves de traje y corbata ante el panel rojo de EALDE Business School",
    posicion: "50% 35%",
  },
  {
    src: `${ruta}/beca.webp`,
    titulo: "La beca de EALDE",
    alt: "Joseph con la beca roja de graduación en el vestíbulo, junto a otros asistentes",
    posicion: "50% 14%",
  },
  {
    src: `${ruta}/semana-presencial.webp`,
    titulo: "Semana presencial",
    alt: "Joseph Rivera Cheves junto a las letras de EALDE y la pantalla de la Semana Presencial 2026",
    posicion: "50% 28%",
  },
  {
    src: `${ruta}/ceremonia.webp`,
    titulo: "Ceremonia de graduación",
    alt: "Graduados con becas rojas en el auditorio de la Semana Presencial de Desarrollo Directivo",
    posicion: "50% 48%",
  },
  {
    src: `${ruta}/diploma.webp`,
    titulo: "El diploma",
    alt: "Joseph muestra el diploma de la Semana Presencial de Desarrollo Directivo en el escenario de EALDE",
    posicion: "50% 26%",
  },
];
