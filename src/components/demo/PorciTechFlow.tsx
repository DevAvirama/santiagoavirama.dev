"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import {
  LineChartIcon,
  ScanEyeIcon,
  ServerIcon,
  SmartphoneIcon,
} from "lucide-react";

const STEPS = [
  {
    icon: SmartphoneIcon,
    key: "app",
  },
  {
    icon: ServerIcon,
    key: "api",
  },
  {
    icon: ScanEyeIcon,
    key: "vision",
    sketch: true,
  },
  {
    icon: LineChartIcon,
    key: "web",
  },
] as const;

/** Esquema de la vista cenital: contorno segmentado y marcador de escala. */
function SegmentationSketch() {
  return (
    <svg viewBox="0 0 120 56" aria-hidden="true" className="mt-3 h-14 w-full text-emerald-400">
      <path
        className="flow-outline"
        pathLength={1}
        d="M22 28c0-12 14-18 34-18 14 0 22 3 28 8l8-5 2 9c4 2 6 4 6 6s-2 4-6 6l-2 9-8-5c-6 5-14 8-28 8-20 0-34-6-34-18z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <g className="flow-marker" fill="currentColor">
        <path d="M2 40h14v14H2zm3 3v8h8v-8z" fillRule="evenodd" />
        <path d="M7 45h3v3H7zm3 3h2v2h-2z" />
      </g>
    </svg>
  );
}

/**
 * Única animación explicativa del sitio: el recorrido de un pesaje.
 * El contenido es visible sin JavaScript y con movimiento reducido; la
 * secuencia corre una vez, cuando la figura entra en pantalla.
 */
export function PorciTechFlow() {
  const t = useTranslations("Flow");
  const ref = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const figure = ref.current;
    if (!figure) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    figure.dataset.state = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          figure.dataset.state = "playing";
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(figure);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={ref} className="porci-flow glass-card mb-10 rounded-2xl p-4 sm:p-6">
      <figcaption className="mb-4 font-mono text-xs text-cyan-400">
        {t("caption")}
      </figcaption>
      <ol className="grid gap-6 md:grid-cols-4">
        {STEPS.map((step, index) => (
          <li
            key={step.key}
            className="relative"
            style={{ "--step": index } as React.CSSProperties}
          >
            {index > 0 && <span aria-hidden="true" className="flow-link" />}
            <div className="flow-step h-full rounded-xl border border-slate-700/80 bg-slate-950/80 p-4">
              <step.icon aria-hidden="true" className="size-5 text-cyan-400" />
              <p className="mt-2 text-sm font-semibold text-white">{t(`${step.key}Title`)}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{t(`${step.key}Text`)}</p>
              {"sketch" in step && <SegmentationSketch />}
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
