import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { PORTADAS } from "@/lib/experienciaInternacional";
import { SITE_NAME } from "@/lib/seo";

export const alt = "Joseph Rivera Cheves en Madrid, Budapest y el lago Lemán. Atestados y formación internacional.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Solo se genera al compilar. El renderizador de Open Graph necesita PNG o JPEG.
async function foto(src: string) {
  const archivo = path.join(process.cwd(), "public", src);
  const bytes = await sharp(archivo).resize({ width: 700, withoutEnlargement: true }).png().toBuffer();
  return `data:image/png;base64,${bytes.toString("base64")}`;
}

export default async function PortadaAtestados() {
  const fotos = await Promise.all(PORTADAS.map(({ src }) => foto(src)));
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", padding: 26, background: "#fbf8f4", color: "#111" }}>
      <div style={{ display: "flex", flexDirection: "column", width: 534, paddingLeft: 32, justifyContent: "center" }}>
        <div style={{ fontSize: 21, color: "#7e0102", letterSpacing: 4 }}>ATESTADOS</div>
        <div style={{ fontSize: 69, lineHeight: 1.04, letterSpacing: -3, marginTop: 29 }}>Joseph Rivera</div>
        <div style={{ fontSize: 69, lineHeight: 1.04, letterSpacing: -3, color: "#7e0102" }}>Cheves</div>
        <div style={{ width: 78, height: 3, background: "#7e0102", margin: "32px 0" }} />
        <div style={{ fontSize: 30 }}>Formación internacional</div>
        <div style={{ fontSize: 30 }}>y seguridad en Europa</div>
        <div style={{ fontSize: 19, color: "#555", marginTop: 42 }}>{SITE_NAME}</div>
      </div>
      {fotos.map((src, index) => (
        // ImageResponse usa elementos de imagen nativos al generar el PNG, no carga imágenes en el navegador.
        // eslint-disable-next-line @next/next/no-img-element
        <img key={index} src={src} alt={PORTADAS[index].alt} width={index === 0 ? 340 : 256}
          height={index === 0 ? 578 : 282} style={{
            position: "absolute", top: index === 2 ? 322 : 26, left: index === 0 ? 565 : 918,
            objectFit: "cover", objectPosition: PORTADAS[index].posicion, borderRadius: 12,
          }} />
      ))}
    </div>, size,
  );
}
