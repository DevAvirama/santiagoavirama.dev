import { useTranslations } from "next-intl";
import Image from "next/image";

const SHOTS = [
  {
    src: "/porcitech/web-pesaje.webp",
    width: 1345,
    height: 765,
    key: "weighing",
  },
  {
    src: "/porcitech/web-resumen.webp",
    width: 1315,
    height: 780,
    key: "summary",
  },
  {
    src: "/porcitech/web-pasaporte.webp",
    width: 540,
    height: 750,
    key: "passport",
  },
  {
    src: "/porcitech/app-sanidad.webp",
    width: 540,
    height: 1118,
    key: "health",
  },
] as const;

/** Video y capturas reales de PorciTech. Cada captura abre a tamaño completo. */
export function PorciTechShots() {
  const t = useTranslations("Shots");

  return (
    <section aria-label={t("section")} className="mb-10 grid grid-cols-2 items-start gap-4">
      <figure className="col-span-2">
        <video
          controls
          muted
          playsInline
          preload="none"
          poster="/porcitech/demo-poster.webp"
          width={1280}
          height={720}
          aria-label={t("video")}
          className="aspect-video h-auto w-full rounded-xl border border-slate-800"
        >
          <source src="/porcitech/demo.mp4" type="video/mp4" />
        </video>
        <figcaption className="mt-2 font-mono text-xs leading-snug text-slate-400">
          {t("videoCaption")}
        </figcaption>
      </figure>
      {SHOTS.map((shot) => (
        <figure key={shot.src}>
          <a href={shot.src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl border border-slate-800 transition-colors hover:border-cyan-500/50">
            <Image
              src={shot.src}
              width={shot.width}
              height={shot.height}
              alt={t(`${shot.key}Alt`)}
              sizes="(min-width: 768px) 380px, 50vw"
              className="h-auto w-full"
            />
          </a>
          <figcaption className="mt-2 font-mono text-xs leading-snug text-slate-400">{t(`${shot.key}Caption`)}</figcaption>
        </figure>
      ))}
    </section>
  );
}
