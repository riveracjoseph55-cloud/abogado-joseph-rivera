import { CAPITULOS, FECHA_REPORTAJE, PERFIL } from "./experienciaInternacional";
import { ANCLA_GIRA, VIDEOS_GIRA } from "./giraEuropa";
import { RC_EALDE } from "./graduacionEalde";
import { SITE_NAME, SITE_URL, schemaAttorney, schemaLegalService, schemaWebSite } from "./seo";

export const URL_PERFIL = SITE_URL + PERFIL;
export const TITULO_PERFIL = "Atestados y formación internacional | Joseph Rivera Cheves";
export const DESCRIPCION_PERFIL = "Currículo de Joseph Rivera Cheves, abogado penalista en Costa Rica. Máster en Compliance en EALDE y gira sobre seguridad ciudadana en Europa Central.";

const persona = { "@id": schemaAttorney["@id"] };
const sitio = { "@id": schemaWebSite["@id"] };
const pagina = { "@id": `${URL_PERFIL}#perfil` };

export function schemaPortada(idioma: "es-CR" | "en") {
  const ingles = idioma === "en";
  const url = ingles ? SITE_URL + "/en" : SITE_URL + "/";
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: ingles ? "Criminal Defense Attorney in Costa Rica" : "Abogado penalista en Costa Rica",
    inLanguage: idioma,
    isPartOf: sitio,
    mainEntity: { "@id": schemaLegalService["@id"] },
    about: persona,
    hasPart: {
      "@type": "WebPageElement",
      "@id": `${url}#experiencia-internacional`,
      name: ingles ? "Joseph Rivera in Europe" : "Joseph Rivera en Europa",
      mentions: CAPITULOS.map(({ id, nombre, portada }) => ({
        "@type": "ImageGallery",
        "@id": `${URL_PERFIL}#${id}`,
        name: nombre,
        url: `${URL_PERFIL}#${id}`,
        inLanguage: "es-CR",
        image: SITE_URL + portada.src,
      })),
    },
  };
}

const perfilAcademico = {
  ...schemaAttorney,
  mainEntityOfPage: pagina,
  hasCredential: schemaAttorney.hasCredential.map((credencial) =>
    credencial.name === RC_EALDE.maestria
      ? {
          ...credencial,
          description: `Especialidad en ${RC_EALDE.especialidad}. Graduación en ${RC_EALDE.ubicacion}, ${RC_EALDE.anio}.`,
          url: `${URL_PERFIL}#${RC_EALDE.id}`,
        }
      : credencial,
  ),
};

const galerias = CAPITULOS.map(({ id, nombre, fotos }) => ({
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  "@id": `${URL_PERFIL}#${id}`,
  url: `${URL_PERFIL}#${id}`,
  name: nombre,
  inLanguage: "es-CR",
  isPartOf: pagina,
  about: persona,
  image: fotos.map(({ src, alt, lugar }) => ({
    "@type": "ImageObject",
    contentUrl: SITE_URL + src,
    caption: alt,
    contentLocation: { "@type": "Place", name: lugar },
  })),
  // No inferir la fecha de publicación a partir del año de la gira.
  video: id === ANCLA_GIRA && VIDEOS_GIRA.some((v) => v.fechaPublicacion)
    ? VIDEOS_GIRA.filter((v) => v.fechaPublicacion).map((v) => ({
        "@type": "VideoObject",
        name: v.titulo,
        thumbnailUrl: SITE_URL + v.poster,
        contentUrl: SITE_URL + v.src,
        uploadDate: v.fechaPublicacion,
      }))
    : undefined,
}));

export const schemasPerfil = [
  perfilAcademico,
  {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    ...pagina,
    url: URL_PERFIL,
    name: TITULO_PERFIL,
    description: DESCRIPCION_PERFIL,
    inLanguage: "es-CR",
    dateModified: FECHA_REPORTAJE,
    isPartOf: sitio,
    mainEntity: persona,
    hasPart: galerias.map((galeria) => ({ "@id": galeria["@id"] })),
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL + "/" },
        { "@type": "ListItem", position: 2, name: "Atestados", item: URL_PERFIL },
      ],
    },
  },
  ...galerias,
];
