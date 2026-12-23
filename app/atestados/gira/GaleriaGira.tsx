"use client";

import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";
import Image from "next/image";
import type { Foto, Video } from "@/lib/giraEuropa";
import visor from "../GraduacionEalde.module.css";
import s from "./GiraEuropa.module.css";

export function Flecha({ direccion }: { direccion: number }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">
      <path d={direccion < 0 ? "M20 12H4m6-6-6 6 6 6" : "M4 12h16m-6-6 6 6-6 6"} />
    </svg>
  );
}

export function Ampliar() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">
      <path d="M14 10l7-7m-5 0h5v5M10 14l-7 7m5 0H3v-5" />
    </svg>
  );
}

export function Play() {
  return <svg width="19" height="19" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M4 2.8a.9.9 0 0 1 1.36-.78l12.2 7.2a.9.9 0 0 1 0 1.56l-12.2 7.2A.9.9 0 0 1 4 17.2Z" /></svg>;
}

export function useDeslizar(mover: (paso: number) => void) {
  const origen = useRef<{ x: number; y: number } | null>(null);
  return {
    onTouchStart({ touches }: TouchEvent) {
      origen.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
    },
    onTouchCancel() { origen.current = null; },
    onTouchEnd({ changedTouches }: TouchEvent) {
      if (!origen.current) return;
      const dx = changedTouches[0].clientX - origen.current.x;
      const dy = changedTouches[0].clientY - origen.current.y;
      origen.current = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) mover(dx < 0 ? 1 : -1);
    },
  };
}

export function Dialogo({ titulo, cerrar, mover, children, multimedia = false, abierto = true }: {
  titulo: string;
  abierto?: boolean;
  cerrar: () => void;
  mover?: (paso: number) => void;
  children: ReactNode;
  multimedia?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!abierto) return;
    const modal = ref.current!;
    const elemento = document.activeElement;
    const root = document.documentElement;
    const anterior = root.style.overflow;
    root.style.overflow = "hidden";
    modal.showModal();
    modal.scrollTop = 0;
    return () => {
      modal.close();
      root.style.overflow = anterior;
      if (elemento instanceof HTMLElement && elemento.isConnected) elemento.focus({ preventScroll: true });
    };
  }, [abierto]);

  function salir() {
    ref.current?.querySelector("video")?.pause();
    cerrar();
  }

  return (
    <dialog ref={ref} className={multimedia ? `${visor.modal} ${s.viewer}` : s.panel} aria-label={titulo}
      onCancel={(event) => { event.preventDefault(); salir(); }}
      onClick={(event) => { if (event.target === event.currentTarget) salir(); }}
      onKeyDown={(event) => {
        if (!mover || event.target instanceof HTMLVideoElement) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        mover(event.key === "ArrowLeft" ? -1 : 1);
      }}>
      <button className={multimedia ? visor.close : s.close} type="button" onClick={salir} aria-label="Cerrar">
        <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 4l16 16M20 4 4 20" /></svg>
      </button>
      {children}
    </dialog>
  );
}

export type Seleccion = { indice: number } & ({ fotos: Foto[] } | { videos: Video[] });

export function GaleriaGira({ seleccion, cerrar }: { seleccion: Seleccion; cerrar: () => void }) {
  const [indice, setIndice] = useState(seleccion.indice);
  const esFoto = "fotos" in seleccion;
  const total = esFoto ? seleccion.fotos.length : seleccion.videos.length;
  const foto = esFoto ? seleccion.fotos[indice] : null;
  const video = esFoto ? null : seleccion.videos[indice];
  const avanzar = (paso: number) => setIndice((i) => (i + paso + total) % total);
  const gestos = useDeslizar(avanzar);

  return (
    <Dialogo titulo={esFoto ? "Fotografías de la gira" : "Videos de la gira"} multimedia cerrar={cerrar} mover={total > 1 ? avanzar : undefined}>
      {foto && (
        <div className={visor.enlarged} {...gestos}>
          <Image key={foto.src} src={foto.src} alt={foto.alt} fill unoptimized loading="eager" draggable={false} />
        </div>
      )}
      {video && (
        <video key={video.src} className={visor.player} aria-label={video.titulo} src={video.src} poster={video.poster}
          controls muted autoPlay playsInline preload="none">
          {video.subtitulos && <track kind="captions" srcLang="es" label="Español" src={video.subtitulos} default />}
        </video>
      )}
      <div aria-live="polite" aria-atomic="true" className={s.legend}>
        <p><span>{indice + 1} / {total}</span>{foto?.lugar ?? video?.ciudad}</p>
        <p>{foto?.alt ?? video?.titulo}</p>
      </div>
      {total > 1 && [-1, 1].map((dir) => (
        <button key={dir} type="button" className={dir < 0 ? visor.prev : visor.next}
          aria-label={`${esFoto ? "Fotografía" : "Video"} ${dir < 0 ? "anterior" : "siguiente"}`} onClick={() => avanzar(dir)}>
          <Flecha direccion={dir} />
        </button>
      ))}
    </Dialogo>
  );
}
