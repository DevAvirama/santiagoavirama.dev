import Image from "next/image";

const SHOTS = [
  {
    src: "/porcitech/web-pesaje.webp",
    width: 1345,
    height: 765,
    alt: "Pantalla web de pesaje con la foto cenital de un cerdo delimitado por el modelo y un peso registrado de 100,91 kg",
    caption: "Web: pesaje a partir de una foto cenital",
  },
  {
    src: "/porcitech/web-resumen.webp",
    width: 1315,
    height: 780,
    alt: "Panel web con total de animales, peso promedio, ganancia diaria, alertas y actividad reciente",
    caption: "Web: resumen operativo de la granja",
  },
  {
    src: "/porcitech/web-pasaporte.webp",
    width: 540,
    height: 750,
    alt: "Pasaporte sanitario público de un animal marcado como no apto por un periodo de carencia activo",
    caption: "Pasaporte público por QR",
  },
  {
    src: "/porcitech/app-sanidad.webp",
    width: 540,
    height: 1118,
    alt: "Aplicación móvil registrando una vacuna, con aviso de bloqueo por tiempo de retiro",
    caption: "App: sanidad y tiempo de retiro",
  },
];

/** Video y capturas reales de PorciTech. Cada captura abre a tamaño completo. */
export function PorciTechShots() {
  return (
    <section aria-label="Video y capturas de PorciTech" className="mb-10 grid grid-cols-2 items-start gap-4">
      <figure className="col-span-2">
        <video
          controls
          muted
          playsInline
          preload="none"
          poster="/porcitech/demo-poster.webp"
          width={1280}
          height={720}
          aria-label="Recorrido de un minuto por la plataforma web de PorciTech, con subtítulos en pantalla y sin audio"
          className="aspect-video h-auto w-full rounded-xl border border-slate-800"
        >
          <source src="/porcitech/demo.mp4" type="video/mp4" />
        </video>
        <figcaption className="mt-2 font-mono text-[11px] leading-snug text-slate-400">
          Recorrido por la web en un minuto, sin audio. Datos de demostración.
        </figcaption>
      </figure>
      {SHOTS.map((shot) => (
        <figure key={shot.src}>
          <a href={shot.src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl border border-slate-800 transition-colors hover:border-cyan-500/50">
            <Image
              src={shot.src}
              width={shot.width}
              height={shot.height}
              alt={shot.alt}
              sizes="(min-width: 768px) 380px, 50vw"
              className="h-auto w-full"
            />
          </a>
          <figcaption className="mt-2 font-mono text-[11px] leading-snug text-slate-400">{shot.caption}</figcaption>
        </figure>
      ))}
    </section>
  );
}
