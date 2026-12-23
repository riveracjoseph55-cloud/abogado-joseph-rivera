"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import { RC_DIARIO_EALDE as diario, RC_EALDE as ealde } from "@/lib/graduacionEalde";
import VisorEalde, { type Contenido } from "./VisorEalde";
import styles from "./GraduacionEalde.module.css";

const numero = (n: number) => String(n).padStart(2, "0");
const fotos = diario.filter((item) => !item.video);
const indices = new Map(fotos.map((foto, i) => [foto, i]));

function Play() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M4 2.8a.9.9 0 0 1 1.36-.78l12.2 7.2a.9.9 0 0 1 0 1.56l-12.2 7.2A.9.9 0 0 1 4 17.2Z" />
    </svg>
  );
}

function Ampliar() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 10l7-7m-5 0h5v5M10 14l-7 7m5 0H3v-5" />
    </svg>
  );
}

function desplazar(lista: HTMLOListElement, sentido: number) {
  const [primera, segunda] = lista.children;
  if (!segunda) return;
  const paso = segunda.getBoundingClientRect().left - primera.getBoundingClientRect().left;
  const fin = lista.scrollWidth - lista.clientWidth;
  const x = lista.scrollLeft;
  const vuelta = sentido > 0 ? x >= fin - 1 : x <= 1;
  const destino = vuelta ? (sentido > 0 ? 0 : fin) : (Math.round(x / paso) + sentido) * paso;
  lista.scrollTo({ left: destino });
}

export default function GraduacionEalde() {
  const lista = useRef<HTMLOListElement>(null);
  const origen = useRef<HTMLButtonElement | null>(null);
  const [contenido, setContenido] = useState<Contenido | null>(null);

  // Con la ruta en streaming, el navegador puede buscar el ancla mientras
  // el contenido sigue oculto. Respetar el desplazamiento si ya se resolvió.
  useEffect(() => {
    if (location.hash !== `#${ealde.id}`) return;
    const frame = requestAnimationFrame(() => {
      if (location.hash === `#${ealde.id}` && window.scrollY === 0) {
        document.getElementById(ealde.id)?.scrollIntoView({ behavior: "instant" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  // En móvil se asoma la imagen contigua, sin dejar su pie de foto a medias.
  useEffect(() => {
    const root = lista.current;
    if (!root) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) entry.target.toggleAttribute("data-partial", entry.intersectionRatio < .8);
    }, { root, threshold: .8 });
    for (const item of root.children) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  function abrir(boton: HTMLButtonElement, medio: Contenido) {
    origen.current = boton;
    setContenido(medio);
  }

  function cerrar() {
    setContenido(null);
    origen.current?.focus({ preventScroll: true });
  }

  return (
    <section id={ealde.id} aria-labelledby="titulo-ealde" className={styles.section}>
      <div className={`rc-wrap ${styles.wrap}`}>
        <div className={styles.intro}>
          <Reveal className={styles.copy}>
            <p className={`rc-eyebrow ${styles.label}`}>Formación internacional<span>/</span>{ealde.anio}</p>
            <h2 id="titulo-ealde" className={styles.title}>Graduación<br /><em className="rc-em">en Madrid</em></h2>
            <p className={styles.school}>{ealde.escuela}</p>
            <p className={styles.description}>
              <strong>Joseph Rivera Cheves</strong> completó el <strong>{ealde.maestria}</strong>, con especialidad en {ealde.especialidad}.
            </p>
            <div className={styles.actions}>
              <button type="button" className={`rc-btn brand ${styles.watch}`} aria-haspopup="dialog"
                onClick={(event) => abrir(event.currentTarget, { video: ealde.video })}>
                <Play />Ver la ceremonia
              </button>
              {diario.length > 0 && (
                <a className={styles.link} href="#diario-ealde" onClick={(event) => {
                  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                    event.preventDefault();
                    document.getElementById("diario-ealde")?.scrollIntoView({ behavior: "instant" });
                    window.history.pushState(null, "", "#diario-ealde");
                  }
                }}>
                  Galería <span aria-hidden="true">↓</span>
                </a>
              )}
            </div>
          </Reveal>
          <Reveal className={styles.cover} variant="fade" delay={80}>
            <button type="button" aria-label="Ampliar fotografía de Joseph en Madrid" aria-haspopup="dialog"
              onClick={(event) => abrir(event.currentTarget, { fotos: [ealde.portada, ...fotos], indice: 0 })}>
              <span className={styles.portrait}>
                <Image src={ealde.portada.src} alt={ealde.portada.alt} fill sizes="(max-width: 719px) 94vw, (max-width: 1440px) 47vw, 677px" quality={90} />
              </span>
              <span className={styles.location}>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M20 10c0 5.7-8 12-8 12s-8-6.3-8-12a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.9" />
                </svg>
                {ealde.ubicacion}
                <Ampliar />
              </span>
            </button>
          </Reveal>
        </div>

        {diario.length > 0 && (
          <section id="diario-ealde" className={styles.journal} aria-labelledby="semana-ealde" aria-roledescription="carrusel">
            <Reveal>
              <div className={styles.heading}>
                <p className={`rc-eyebrow ${styles.label}`}>Diario fotográfico</p>
                <h3 id="semana-ealde" className={styles.subtitle}>La semana <em className="rc-em">presencial</em></h3>
                <p className={styles.summary}>Semana Presencial de Desarrollo Directivo de EALDE.</p>
                <div className={styles.arrows} data-count={diario.length}>
                  {[-1, 1].map((dir) => (
                    <button key={dir} type="button" aria-controls="fotos-ealde" aria-label={dir < 0 ? "Retroceder en el diario" : "Avanzar en el diario"}
                      onClick={() => lista.current && desplazar(lista.current, dir)}>
                      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={dir < 0 ? "M20 12H4m6-6-6 6 6 6" : "M4 12h16m-6-6 6 6-6 6"} />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
              <ol id="fotos-ealde" ref={lista} className={styles.list}>
                {diario.map((item) => {
                  const { src, titulo, video } = item;
                  const indice = indices.get(item) ?? 0;
                  const etiqueta = video ? `Reproducir ${titulo}, ${video.duracion}` : `Ampliar ${numero(indice + 1)} · ${titulo}`;
                  return (
                    <li key={src}>
                      <button type="button" aria-haspopup="dialog" aria-label={etiqueta}
                        onClick={(event) => abrir(event.currentTarget, video
                          ? { video: { src: video.src, poster: src, titulo } }
                          : { fotos, indice })}>
                        <span className={styles.frame}>
                          <Image src={src} alt={item.alt} fill quality={87} style={{ objectPosition: item.posicion ?? "center" }}
                            sizes="(max-width: 719px) 84vw, (max-width: 939px) 46vw, (max-width: 1440px) 30vw, 428px" />
                          {video ? <span className={styles.clip}><Play /></span> : <Ampliar />}
                        </span>
                        <span className={styles.caption}><span>{video?.duracion ?? numero(indice + 1)}</span>{titulo}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </Reveal>
          </section>
        )}

        <Reveal variant="fade">
          <div className={styles.cinema}>
            <div className={styles.still}>
              <Image src={ealde.video.poster} alt="Joseph Rivera Cheves con el diploma en el escenario de EALDE" fill quality={90}
                sizes="(max-width: 719px) 100vw, (max-width: 1440px) 46vw, 650px" />
            </div>
            <div className={styles.filmCopy}>
              <p className={`rc-eyebrow ${styles.label}`}>Graduación<span>/</span>{ealde.anio}</p>
              <h3 className={styles.subtitle}>La entrega <em>del título</em></h3>
              <p className={styles.byline}>Joseph Rivera Cheves <span>·</span> {ealde.escuela}</p>
              <button className={styles.link} type="button" aria-haspopup="dialog"
                onClick={(event) => abrir(event.currentTarget, { video: ealde.video })}>
                Reproducir video <span aria-hidden="true">↗</span>
              </button>
            </div>
            <button type="button" className={styles.play} aria-label="Reproducir la entrega del título" aria-haspopup="dialog"
              onClick={(event) => abrir(event.currentTarget, { video: ealde.video })}>
              <Play />
            </button>
          </div>
        </Reveal>
      </div>
      {contenido && <VisorEalde contenido={contenido} cerrar={cerrar} />}
    </section>
  );
}
