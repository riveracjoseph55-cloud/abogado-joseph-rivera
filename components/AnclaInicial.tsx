"use client";

import { useEffect } from "react";

// Con el HTML por streaming, el navegador puede buscar el fragmento antes
// de que exista el destino. No mover la página si el usuario ya se desplazó.
export default function AnclaInicial({ ids }: { ids: string[] }) {
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const id = location.hash.slice(1);
      if (window.scrollY === 0 && ids.includes(id)) {
        document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [ids]);
  return null;
}
