import type { MetadataRoute } from "next";
import { RC_CASES, RC_AREAS, RC_COMUNICADOS } from "@/lib/data";
import { FECHA_REPORTAJE, IMAGENES_PERFIL, PORTADAS } from "@/lib/experienciaInternacional";
import { SITE_URL as BASE } from "@/lib/seo";

const imagenesPortada = PORTADAS.map(({ src }) => BASE + src);

export default function sitemap(): MetadataRoute.Sitemap {
  // La fecha de compilación y el año del caso no son fechas de edición.
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE,
      lastModified: FECHA_REPORTAJE,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [`${BASE}/images/og-image.png`, `${BASE}/images/joseph/editorial-cutout.png`, `${BASE}/images/logo.png`, ...imagenesPortada],
      alternates: { languages: { "es-CR": BASE, en: `${BASE}/en`, "x-default": BASE } },
    },
    {
      url: `${BASE}/en`,
      lastModified: FECHA_REPORTAJE,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${BASE}/images/og-image.png`, ...imagenesPortada],
      alternates: { languages: { "es-CR": BASE, en: `${BASE}/en`, "x-default": BASE } },
    },
    {
      url: `${BASE}/quien`,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${BASE}/images/joseph-hero.png`, `${BASE}/images/joseph3.jpg`],
      alternates: { languages: { "es-CR": `${BASE}/quien` } },
    },
    {
      url: `${BASE}/casos`,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [
        `${BASE}/images/joseph10.jpg`,
        `${BASE}/images/joseph7.jpg`,
        `${BASE}/images/joseph3.jpg`,
        `${BASE}/images/joseph4.jpg`,
      ],
      alternates: { languages: { "es-CR": `${BASE}/casos` } },
    },
    {
      url: `${BASE}/especialidades`,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: { languages: { "es-CR": `${BASE}/especialidades` } },
    },
    {
      url: `${BASE}/prensa`,
      changeFrequency: "weekly",
      priority: 0.8,
      images: [`${BASE}/images/joseph-prensa.jpg`],
      alternates: { languages: { "es-CR": `${BASE}/prensa` } },
    },
    {
      url: `${BASE}/atestados`,
      lastModified: FECHA_REPORTAJE,
      changeFrequency: "monthly",
      priority: 0.7,
      images: IMAGENES_PERFIL.map(({ src }) => BASE + src),
      alternates: { languages: { "es-CR": `${BASE}/atestados` } },
    },
    {
      url: `${BASE}/contacto`,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: { languages: { "es-CR": `${BASE}/contacto` } },
    },
    {
      url: `${BASE}/libro`,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        `${BASE}/images/libro/canibal-og.jpg?v=2`,
        `${BASE}/images/libro/canibal-portada.jpg?v=2`,
        `${BASE}/images/libro/canibal-banner.jpg?v=2`,
      ],
      alternates: { languages: { "es-CR": `${BASE}/libro` } },
    },
    {
      url: `${BASE}/libro/presentacion`,
      lastModified: "2026-09-23",
      changeFrequency: "monthly",
      priority: 0.85,
      images: [`${BASE}/images/libro/presentacion/presentacion-canibal-og.jpg`],
      alternates: { languages: { "es-CR": `${BASE}/libro/presentacion` } },
    },
  ];

  const casePages: MetadataRoute.Sitemap = RC_CASES.map(c => ({
    url: `${BASE}/casos/${c.slug}`,
    changeFrequency: c.statusTone === "active" ? ("weekly" as const) : ("yearly" as const),
    priority: 0.85,
    images: [`${BASE}/images/${c.media}`],
    alternates: {
      languages: c.slug === "carla-stefaniak"
        ? { "es-CR": `${BASE}/casos/${c.slug}`, en: `${BASE}/en/casos/carla-stefaniak` }
        : { "es-CR": `${BASE}/casos/${c.slug}` },
    },
  }));

  const stefaniak = RC_CASES.find(c => c.slug === "carla-stefaniak");
  const enCasePages: MetadataRoute.Sitemap = stefaniak ? [
    {
      url: `${BASE}/en/casos/carla-stefaniak`,
      changeFrequency: "yearly",
      priority: 0.8,
      images: [`${BASE}/images/${stefaniak.media}`],
      alternates: { languages: { "es-CR": `${BASE}/casos/carla-stefaniak`, en: `${BASE}/en/casos/carla-stefaniak` } },
    },
  ] : [];

  const areaPages: MetadataRoute.Sitemap = RC_AREAS.map(a => ({
    url: `${BASE}/especialidades/${a.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.85,
    alternates: { languages: { "es-CR": `${BASE}/especialidades/${a.slug}` } },
  }));

  // Comunicados de prensa
  const comunicadosHub: MetadataRoute.Sitemap = [{
    url: `${BASE}/comunicados`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
    alternates: { languages: { "es-CR": `${BASE}/comunicados` } },
  }];

  const comunicadoPages: MetadataRoute.Sitemap = RC_COMUNICADOS.map(c => ({
    url: `${BASE}/comunicados/${c.slug}`,
    lastModified: c.updatedAt ?? c.date,
    changeFrequency: "yearly" as const,
    priority: 0.8,
    alternates: { languages: { "es-CR": `${BASE}/comunicados/${c.slug}` } },
  }));

  // Entrevistas / cobertura mediática
  const entrevistaPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/entrevistas/columbia-por-tres-razones-reinsercion-social`,
      lastModified: "2026-07-22",
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [`${BASE}/images/entrevistas/columbia-por-tres-razones-og.jpg`],
      alternates: { languages: { "es-CR": `${BASE}/entrevistas/columbia-por-tres-razones-reinsercion-social` } },
    },
    {
      url: `${BASE}/entrevistas/conclusiones-apelacion-nadia-peraza-san-ramon`,
      lastModified: "2026-07-15",
      changeFrequency: "monthly" as const,
      priority: 0.85,
      images: [`${BASE}/images/entrevistas/conclusiones-apelacion-og.jpg`],
      alternates: { languages: { "es-CR": `${BASE}/entrevistas/conclusiones-apelacion-nadia-peraza-san-ramon` } },
    },
    {
      url: `${BASE}/entrevistas/canal-opa-nadia-peraza`,
      lastModified: "2026-07-06",
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [`${BASE}/images/entrevistas/opa-nadia-peraza-og.jpg`],
      alternates: { languages: { "es-CR": `${BASE}/entrevistas/canal-opa-nadia-peraza` } },
    },
    {
      url: `${BASE}/entrevistas/trivision-apelacion-nadia-peraza`,
      lastModified: "2026-07-08",
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [`${BASE}/images/entrevistas/trivision-nadia-peraza-og.jpg`],
      alternates: { languages: { "es-CR": `${BASE}/entrevistas/trivision-apelacion-nadia-peraza` } },
    },
    {
      url: `${BASE}/entrevistas/la-teja-bolados-legales-femicidio`,
      lastModified: "2026-07-09",
      changeFrequency: "monthly" as const,
      priority: 0.85,
      images: [`${BASE}/images/entrevistas/la-teja-nadia-peraza-og.jpg`],
      alternates: { languages: { "es-CR": `${BASE}/entrevistas/la-teja-bolados-legales-femicidio` } },
    },
    {
      url: `${BASE}/entrevistas/multimedios-unibe-condena-civil`,
      lastModified: "2022-02-25",
      changeFrequency: "monthly" as const,
      priority: 0.7,
      images: [`${BASE}/images/entrevistas/multimedios-unibe-condena-og.jpg`],
      alternates: { languages: { "es-CR": `${BASE}/entrevistas/multimedios-unibe-condena-civil` } },
    },
  ];

  // Páginas legales excluidas del sitemap (robots: noindex)

  return [...staticPages, ...casePages, ...enCasePages, ...areaPages, ...comunicadosHub, ...comunicadoPages, ...entrevistaPages];
}
