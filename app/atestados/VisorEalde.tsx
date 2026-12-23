"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { FotoEalde, RC_EALDE } from "@/lib/graduacionEalde";
import styles from "./GraduacionEalde.module.css";

export type Contenido =
  | { video: typeof RC_EALDE.video }
  | { fotos: FotoEalde[]; indice: number };

export default function VisorEalde({ contenido, cerrar }: { contenido: Contenido; cerrar: () => void }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const inicio = useRef<{ x: number; y: number } | null>(null);
  const [indice, setIndice] = useState("indice" in contenido ? contenido.indice : 0);
  const fotos = "fotos" in contenido ? contenido.fotos : [];
  const foto = fotos[indice];
  const video = "video" in contenido ? contenido.video : null;

  useEffect(() => {
    const modal = dialogo.current!;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    modal.showModal();
    return () => {
      modal.close();
      root.style.overflow = overflow;
    };
  }, []);

  function mover(paso: number) {
    setIndice((actual) => (actual + paso + fotos.length) % fotos.length);
  }

  function salir() {
    dialogo.current?.querySelector("video")?.pause();
    dialogo.current?.close();
    cerrar();
  }

  return (
    <dialog ref={dialogo} className={styles.modal} aria-label={video?.titulo ?? "Fotografías de EALDE"}
      onCancel={(event) => { event.preventDefault(); salir(); }}
      onClick={(event) => { if (event.target === event.currentTarget) salir(); }}
      onKeyDown={(event) => {
        if (!foto || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        mover(event.key === "ArrowRight" ? 1 : -1);
      }}>
      <button type="button" className={styles.close} aria-label="Cerrar" onClick={salir}>
        <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 4l16 16M20 4 4 20" /></svg>
      </button>
      {video ? (
        <video className={styles.player} src={video.src} poster={video.poster} aria-label={video.titulo}
          controls playsInline preload="none" muted autoPlay />
      ) : (
        <>
          <div className={styles.enlarged}
            onTouchStart={({ touches }) => {
              inicio.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
            }}
            onTouchCancel={() => { inicio.current = null; }}
            onTouchEnd={({ changedTouches }) => {
              if (!inicio.current) return;
              const dx = changedTouches[0].clientX - inicio.current.x;
              const dy = changedTouches[0].clientY - inicio.current.y;
              inicio.current = null;
              if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) mover(dx < 0 ? 1 : -1);
            }}>
            <Image key={foto.src} src={foto.src} alt={foto.alt} fill unoptimized loading="eager" draggable={false} />
          </div>
          <p className={styles.legend} aria-live="polite" aria-atomic="true">
            <span>{indice + 1} / {fotos.length}</span>{foto.titulo}
          </p>
          {fotos.length > 1 && [-1, 1].map((dir) => (
            <button key={dir} type="button" onClick={() => mover(dir)}
              className={dir < 0 ? styles.prev : styles.next} aria-label={dir < 0 ? "Fotografía anterior" : "Fotografía siguiente"}>
              <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none" aria-hidden="true">
                <path d={dir < 0 ? "m15 5-7 7 7 7" : "m9 5 7 7-7 7"} />
              </svg>
            </button>
          ))}
        </>
      )}
    </dialog>
  );
}
