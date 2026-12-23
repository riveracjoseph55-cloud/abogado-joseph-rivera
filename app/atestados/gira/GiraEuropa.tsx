"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import {
  ANCLA_GIRA, FOTOS_LEMAN, FOTOS_POLONIA, FOTOS_VARSOVIA, FUENTES_POLONIA, VIDEOS_GIRA,
  type Destino, type Foto,
} from "@/lib/giraEuropa";
import { Ampliar, Dialogo, Flecha, GaleriaGira, Play, useDeslizar, type Seleccion } from "./GaleriaGira";
import DiarioViaje, { Detalle, Fuentes, Videos } from "./DiarioViaje";
import s from "./GiraEuropa.module.css";

function Postal({ fotos, abrir, carrusel = false }: {
  fotos: Foto[];
  abrir: (medio: Seleccion) => void;
  carrusel?: boolean;
}) {
  const [indice, setIndice] = useState(0);
  const foto = fotos[indice];
  const multiple = carrusel && fotos.length > 1;
  const cambiar = (dir: number) => setIndice((i) => (i + dir + fotos.length) % fotos.length);
  const gestos = useDeslizar(cambiar);
  if (!foto) return null;
  return (
    <figure className={s.postcard}>
      <button type="button" aria-haspopup="dialog" aria-label={`Ampliar fotografía de ${foto.lugar}`}
        className={s.frame} {...(multiple ? gestos : {})} onClick={() => abrir({ fotos, indice })}>
        <Image key={foto.src} src={foto.src} alt={foto.alt} fill quality={90} style={{ objectPosition: foto.posicion }}
          sizes="(max-width: 719px) 94vw, (max-width: 1440px) 51vw, 730px" />
      </button>
      <figcaption>
        <span aria-live="polite" aria-atomic="true">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M20 10c0 5.7-8 12-8 12s-8-6.3-8-12a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.9" />
          </svg>
          {foto.lugar}
          {multiple && <span className={s.srOnly}>{indice + 1} de {fotos.length}</span>}
        </span>
        {multiple && [-1, 1].map((dir) => (
          <button type="button" key={dir} aria-label={`Foto ${dir < 0 ? "anterior" : "siguiente"} de Polonia`} onClick={() => cambiar(dir)}>
            <Flecha direccion={dir} />
          </button>
        ))}
        <button type="button" aria-label={`Ver ${foto.lugar} en pantalla completa`} aria-haspopup="dialog" onClick={() => abrir({ fotos, indice })}>
          <Ampliar />
        </button>
      </figcaption>
    </figure>
  );
}

export default function GiraEuropa() {
  const [medio, abrir] = useState<Seleccion | null>(null);
  const [panel, verPanel] = useState<Destino | "fuentes" | null>(null);
  const principal = VIDEOS_GIRA[0];
  const videosPolonia = VIDEOS_GIRA.filter((v) => v.ciudad === "Varsovia" || v.ciudad === "Cracovia");

  useEffect(() => {
    // Resolver el ancla si el servidor entregó el contenido después de la navegación.
    const frame = requestAnimationFrame(() => {
      const ancla = location.hash.slice(1);
      if ([ANCLA_GIRA, "lago-leman", "recorrido-polonia"].includes(ancla) && window.scrollY === 0) {
        document.getElementById(ancla)?.scrollIntoView({ behavior: "instant" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section id={ANCLA_GIRA} className={s.section} aria-labelledby="titulo-gira"
      onClickCapture={(event) => {
        // Safari no siempre enfoca los botones al pulsarlos con el dedo.
        if (event.target instanceof Element) {
          event.target.closest<HTMLButtonElement>('button[aria-haspopup="dialog"]')?.focus({ preventScroll: true });
        }
      }}>
      <div className={`rc-wrap ${s.wrap}`}>
        <div className={s.intro}>
          <Reveal className={s.copy}>
            <p className={s.label}>Gira internacional <span>/</span> 2026</p>
            <h2 className={s.title} id="titulo-gira">Seguridad en<br /><em className="rc-em">Europa Central</em></h2>
            <p className={s.name}>Joseph Rivera Cheves</p>
            <p>Con motivo de su graduación en Madrid, el abogado costarricense Joseph Rivera Cheves recorrió seis ciudades de Europa Central para conocer diferentes modelos de <strong>seguridad ciudadana</strong>, legislación penal, prevención del delito y <strong>protección de las víctimas</strong>.</p>
            <p>El recorrido permitió analizar experiencias internacionales y reflexionar sobre las medidas que podrían contribuir al fortalecimiento de la seguridad en Costa Rica.</p>
            <div className={s.actions}>
              <a className={`rc-btn brand ${s.explore}`} href="#recorrido-polonia" onClick={(event) => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                const destino = document.getElementById("recorrido-polonia");
                if (!destino) return;
                event.preventDefault();
                // Al pulsar aquí, la cabecera ya está contraída.
                const top = destino.getBoundingClientRect().top + window.scrollY - 94;
                const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                window.history.pushState(null, "", "#recorrido-polonia");
                destino.focus({ preventScroll: true });
                window.scrollTo({ top, behavior: reducir ? "instant" : "smooth" });
              }}>
                <Play /> Explorar la gira <span aria-hidden="true">↓</span>
              </a>
              <span>5 países · 6 ciudades</span>
            </div>
          </Reveal>
          <Reveal variant="fade" delay={70} className={s.cover}>
            <Postal fotos={FOTOS_VARSOVIA} abrir={abrir} />
          </Reveal>
        </div>

        <section id="recorrido-polonia" tabIndex={-1} aria-labelledby="titulo-polonia" className={s.poland}>
          <Reveal className={s.polandHeading}>
            <p className={s.label}>Varsovia y Cracovia</p>
            <h3 id="titulo-polonia" className={s.subtitle}>Polonia <em className="rc-em">en primer plano</em></h3>
          </Reveal>
          <Reveal className={s.polandAlbum} variant="fade">
            <Postal fotos={FOTOS_POLONIA} abrir={abrir} carrusel />
          </Reveal>
          <Reveal className={s.policy}>
            <h4>Protección inmediata</h4>
            <p>Cuando la violencia doméstica pone en riesgo la vida o la salud, la policía polaca puede ordenar al agresor abandonar de inmediato la vivienda compartida y mantenerse alejado de ella y de su entorno inmediato durante 14 días.</p>
            <h4>Patrullaje nocturno</h4>
            <p>En el verano de 2026, Cracovia reforzó las patrullas policiales y municipales en su centro histórico, también de noche, como medida de prevención.</p>
            <button type="button" className={s.link} aria-haspopup="dialog" onClick={() => verPanel("fuentes")}>Ver fuentes <span aria-hidden="true">↗</span></button>
            <Videos videos={videosPolonia} abrir={abrir} />
          </Reveal>
        </section>

        <Reveal><DiarioViaje abrir={abrir} verDestino={verPanel} /></Reveal>

        {principal && (
          <Reveal variant="fade">
            <div className={s.cinema}>
              <div className={s.still}>
                <Image src={principal.poster} alt={`Joseph Rivera Cheves en ${principal.ciudad}`} fill quality={90}
                  style={{ objectPosition: principal.posicion }} sizes="(max-width: 719px) 95vw, (max-width: 1440px) 58vw, 840px" />
              </div>
              <div>
                <p className={s.label}>Desde {principal.ciudad} <span>/</span> Video</p>
                <h3 className={s.subtitle}>¿Qué puede aprender<br /><em>Costa Rica?</em></h3>
                <button type="button" className={s.link} aria-haspopup="dialog" onClick={() => abrir({ videos: VIDEOS_GIRA, indice: 0 })}>
                  Ver la reflexión de Joseph <span aria-hidden="true">↗</span>
                  <span aria-hidden="true" className={s.play}><Play /></span>
                </button>
              </div>
            </div>
          </Reveal>
        )}
        <section id="lago-leman" aria-labelledby="titulo-leman" className={s.lake}>
          <Reveal>
            <p className={s.label}>Suiza y Francia</p>
            <h3 className={s.subtitle} id="titulo-leman">A orillas del <em className="rc-em">lago Lemán</em></h3>
            <p>En la ribera suiza, Joseph Rivera Cheves visitó Montreux, Vevey, Lausana y Ginebra. En la orilla francesa, el recorrido incluyó Évian-les-Bains y Thonon-les-Bains.</p>
            <button className={s.link} type="button" aria-haspopup="dialog" onClick={() => abrir({ fotos: FOTOS_LEMAN, indice: 0 })}>
              Ver las fotografías <span aria-hidden="true">↗</span>
            </button>
          </Reveal>
          <Reveal variant="fade" className={s.mosaic}>
            {FOTOS_LEMAN.map((foto, indice) => (
              <button key={foto.src} type="button" className={s.frame} aria-label={`Ampliar fotografía de ${foto.lugar}`}
                aria-haspopup="dialog" onClick={() => abrir({ fotos: FOTOS_LEMAN, indice })}>
                <Image src={foto.src} alt={foto.alt} fill quality={87} style={{ objectPosition: foto.posicion }}
                  sizes={indice === 0 ? "(max-width: 719px) 44vw, (max-width: 1440px) 24vw, 346px" : "(max-width: 719px) 24vw, (max-width: 1440px) 15vw, 220px"} />
                <Ampliar />
              </button>
            ))}
          </Reveal>
        </section>
      </div>
      {panel && (
        <Dialogo titulo={panel === "fuentes" ? "Fuentes oficiales de Polonia" : panel.ciudad} cerrar={() => verPanel(null)}>
          {panel === "fuentes" ? (
            <article className={s.article}>
              <p className={s.label}>Polonia</p>
              <h4 className={s.headline}>Fuentes <em className="rc-em">oficiales</em></h4>
              <Fuentes fuentes={FUENTES_POLONIA} />
            </article>
          ) : <Detalle destino={panel} abrir={abrir} />}
        </Dialogo>
      )}
      {medio && <GaleriaGira seleccion={medio} cerrar={() => abrir(null)} />}
    </section>
  );
}
