import { ANCLA_GIRA, ANCLA_LEMAN, CAPITALES, FOTOS_LEMAN, FOTOS_POLONIA, VIDEOS_GIRA, type Foto } from "./giraEuropa";
import { RC_DIARIO_EALDE, RC_EALDE, type FotoEalde } from "./graduacionEalde";

// Una sola fuente para los enlaces de portada, las galerías y los mapas XML.
export const PERFIL = "/atestados";
export const FECHA_REPORTAJE = "2026-12-23";

const madrid = [RC_EALDE.portada, ...RC_DIARIO_EALDE.filter((item) => !item.video)]
  .map(({ src, alt, posicion }: FotoEalde): Foto => ({
    src, alt, lugar: RC_EALDE.ubicacion, posicion: posicion ?? "50% 35%",
  }));

const europa = [...FOTOS_POLONIA, ...CAPITALES.flatMap((ciudad) => ciudad.fotos)];

type Capitulo = {
  id: string;
  nombre: string;
  nombreEn: string;
  portada: Foto;
  altEn: string;
  fotos: Foto[];
};

export const CAPITULOS: Capitulo[] = [
  {
    id: RC_EALDE.id,
    nombre: "Graduación en Madrid",
    nombreEn: "Graduation in Madrid",
    portada: madrid.find((foto) => foto.src.endsWith("/semana-presencial.webp")) ?? madrid[0],
    altEn: "Joseph Rivera Cheves wearing the red EALDE Business School graduation sash in Madrid",
    fotos: madrid,
  },
  {
    id: ANCLA_GIRA,
    nombre: "Seguridad en Europa Central",
    nombreEn: "Public safety in Central Europe",
    portada: CAPITALES[0].fotos[0] ?? europa[0],
    altEn: "Joseph on the Danube opposite the Hungarian Parliament in Budapest",
    fotos: europa,
  },
  {
    id: ANCLA_LEMAN,
    nombre: "A orillas del lago Lemán",
    nombreEn: "On the shores of Lake Geneva",
    portada: FOTOS_LEMAN[0],
    altEn: "Joseph by Lake Geneva with the mountains in the distance",
    fotos: FOTOS_LEMAN,
  },
];

export const PORTADAS = CAPITULOS.map((capitulo) => capitulo.portada);
export const IMAGENES_PERFIL = [
  { src: "/images/joseph/atestados-retrato.webp", alt: "Joseph Rivera Cheves, abogado penalista en Costa Rica" },
  { src: "/images/atestados/curriculo-full.jpg", alt: "Currículo y formación académica de Joseph Rivera Cheves" },
  ...CAPITULOS.flatMap((capitulo) => capitulo.fotos),
  { src: RC_EALDE.video.poster, alt: RC_EALDE.video.titulo },
  ...RC_DIARIO_EALDE.filter((item) => item.video),
  ...VIDEOS_GIRA.map(({ poster, titulo }) => ({ src: poster, alt: titulo })),
];
