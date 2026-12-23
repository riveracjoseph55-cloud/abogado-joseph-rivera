import Image from "next/image";
import { CAPITULOS, PERFIL } from "@/lib/experienciaInternacional";
import Reveal from "./Reveal";
import AnclaInicial from "./AnclaInicial";
import s from "./ExperienciaInternacional.module.css";

export default function ExperienciaInternacional({ english = false }: { english?: boolean }) {
  return (
    <section id="experiencia-internacional" aria-labelledby="titulo-internacional" className={s.feature}>
      <AnclaInicial ids={["experiencia-internacional"]} />
      <div className="rc-wrap">
        <Reveal variant="fade" className={s.spread}>
          <p className={`rc-eyebrow ${s.label}`}>
            {english ? "International experience" : "Experiencia internacional"} <span>/</span> 2026
          </p>
          <h2 id="titulo-internacional" className={s.title}>
            Joseph Rivera <em className="rc-em">{english ? "in Europe" : "en Europa"}</em>
          </h2>
          <p className={s.intro}>
            {english
              ? "After graduating from EALDE Business School in Madrid, Costa Rican criminal defense attorney Joseph Rivera Cheves explored how six Central European cities approach crime prevention and victim protection."
              : "Tras graduarse en EALDE Business School en Madrid, el abogado penalista costarricense Joseph Rivera Cheves recorrió seis ciudades de Europa Central para conocer sus políticas de prevención del delito y protección de las víctimas."}
          </p>
          {english && <p className={s.language}>All three stories are in Spanish.</p>}
          <ul className={s.chapters}>
            {CAPITULOS.map(({ id, nombre, nombreEn, portada, altEn }, index) => (
              <li key={id}>
                <a href={`${PERFIL}#${id}`} hrefLang="es-CR"
                  aria-label={english ? nombreEn : nombre}>
                  <span className={s.photo}>
                    <Image src={portada.src} alt={english ? altEn : portada.alt} fill quality={87}
                      sizes={index === 0
                        ? "(max-width: 719px) 100px, (max-width: 999px) 45vw, (max-width: 1440px) 27vw, 388px"
                        : "(max-width: 719px) 100px, (max-width: 1440px) 22vw, 316px"}
                      style={{ objectPosition: portada.posicion }} />
                  </span>
                  <span aria-hidden="true" className={s.number}>{String(index + 1).padStart(2, "0")}</span>
                  <span>{english ? nombreEn : nombre}</span>
                  <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">
                    <path d="M3 12h17m-7-7 7 7-7 7" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
