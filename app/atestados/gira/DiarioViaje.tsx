"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CAPITALES, VIDEOS_GIRA, type Destino, type Fuente, type Video } from "@/lib/giraEuropa";
import { Ampliar, Flecha, Play, type Seleccion } from "./GaleriaGira";
import s from "./GiraEuropa.module.css";

export function Fuentes({ fuentes }: { fuentes: Fuente[] }) {
  return (
    <ul className={s.sources}>
      {fuentes.map(({ entidad, titulo, url }) => (
        <li key={url}>
          <a href={url} target="_blank" rel="noopener noreferrer">
            <strong>{entidad} <span aria-hidden="true">↗</span></strong>
            {titulo}
          </a>
        </li>
      ))}
    </ul>
  );
}

type Abrir = (seleccion: Seleccion) => void;

export function Videos({ videos, abrir }: { videos: Video[]; abrir: Abrir }) {
  return videos.map((video, indice) => (
    <button key={video.src} type="button" className={s.clip} aria-haspopup="dialog"
      onClick={() => abrir({ videos, indice })}>
      <Play />{video.titulo}
    </button>
  ));
}

export function Detalle({ destino, abrir }: { destino: Destino; abrir: Abrir }) {
  const { pais, ciudad, recorrido, medida, ventaja, reflexion, fotos, fuentes } = destino;
  return (
    <article className={s.article}>
      <p className={s.label}>{pais}</p>
      <h4 className={s.headline}>{ciudad}</h4>
      <p>{recorrido}</p>
      <Videos videos={VIDEOS_GIRA.filter((video) => video.ciudad === ciudad)} abrir={abrir} />
      {fotos.length > 0 && (
        <div className={s.album}>
          {fotos.map((foto, indice) => (
            <button key={foto.src} type="button" aria-haspopup="dialog" className={s.frame}
              aria-label={`Ampliar fotografía ${indice + 1} de ${ciudad}`} onClick={() => abrir({ fotos, indice })}>
              <Image src={foto.src} alt={foto.alt} fill style={{ objectPosition: foto.posicion }} sizes="(max-width: 600px) 43vw, 240px" />
              <Ampliar />
            </button>
          ))}
        </div>
      )}
      <h5>Medida local</h5>
      <p>{medida}</p>
      <h5>Qué aporta</h5>
      <p>{ventaja}</p>
      <h5>Reflexión para Costa Rica</h5>
      <p>{reflexion}</p>
      <h5>Fuentes oficiales</h5>
      <Fuentes fuentes={fuentes} />
    </article>
  );
}

export default function DiarioViaje({ abrir, verDestino }: { abrir: Abrir; verDestino: (destino: Destino) => void }) {
  const lista = useRef<HTMLOListElement>(null);
  const [ronda, setRonda] = useState(0);

  useEffect(() => {
    const root = lista.current!;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) entry.target.toggleAttribute("data-partial", entry.intersectionRatio < .75);
    }, { root, threshold: .75 });
    for (const item of root.children) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  function avanzar(sentido: number) {
    const diario = lista.current!;
    const fin = diario.scrollWidth - diario.clientWidth;
    // Con las cuatro ciudades a la vista, las flechas recorren sus álbumes en paralelo.
    if (fin <= 1) {
      setRonda((i) => i + sentido);
      return;
    }
    const [primera, segunda] = diario.children;
    const paso = segunda.getBoundingClientRect().left - primera.getBoundingClientRect().left;
    const actual = diario.scrollLeft;
    const vuelta = sentido > 0 ? actual >= fin - 1 : actual <= 1;
    const left = vuelta ? (sentido > 0 ? 0 : fin) : (Math.round(actual / paso) + sentido) * paso;
    diario.scrollTo({ left });
  }

  return (
    <section className={s.diary} aria-labelledby="diario-viaje" aria-roledescription="carrusel">
      <div className={s.heading}>
        <p className={s.label}>Diario de viaje</p>
        <h3 className={s.subtitle} id="diario-viaje">Cuatro capitales, <em className="rc-em">cuatro enfoques</em></h3>
        <div className={s.arrows}>
          {[-1, 1].map((dir) => (
            <button key={dir} type="button" aria-controls="capitales-gira"
              aria-label={dir < 0 ? "Retroceder en el diario de viaje" : "Avanzar en el diario de viaje"} onClick={() => avanzar(dir)}>
              <Flecha direccion={dir} />
            </button>
          ))}
        </div>
      </div>
      <ol id="capitales-gira" className={s.list} ref={lista}>
        {CAPITALES.map((destino) => {
          const { fotos, pais, ciudad, resumen } = destino;
          const indice = fotos.length ? (ronda % fotos.length + fotos.length) % fotos.length : 0;
          const foto = fotos[indice];
          return (
            <li key={ciudad}>
              {foto && (
                <div className={s.frame}>
                  <Image key={foto.src} src={foto.src} alt={foto.alt} fill quality={87} style={{ objectPosition: foto.posicion }}
                    sizes="(max-width: 719px) 84vw, (max-width: 839px) 46vw, (max-width: 1440px) 23vw, 325px" />
                  <button type="button" aria-label={`Ampliar fotografía de ${ciudad}`} aria-haspopup="dialog" className={s.zoom}
                    onClick={() => abrir({ fotos, indice })}>
                    <Ampliar />
                  </button>
                </div>
              )}
              <div className={s.caption}>
                <p className={s.country}>{pais}</p>
                <h4><button type="button" className={s.city} aria-haspopup="dialog" onClick={() => verDestino(destino)}>{ciudad}</button></h4>
                <p>{resumen}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
