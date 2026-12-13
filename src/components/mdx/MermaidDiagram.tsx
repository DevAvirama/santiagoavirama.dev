"use client";

import * as React from "react";
import { Reveal } from "@/components/motion/Reveal";

interface MermaidDiagramProps {
  chart: string;
}

// Mermaid pesa cientos de KB: se descarga solo cuando el diagrama está cerca.
let mermaidPromise: Promise<typeof import("mermaid").default> | null = null;

function loadMermaid() {
  mermaidPromise ??= import("mermaid").then(({ default: mermaid }) => {
    mermaid.initialize({
      startOnLoad: false,
      theme: "dark",
      // Fondo de etiquetas más oscuro: contraste AA con el texto del tema.
      themeVariables: {
        edgeLabelBackground: "#1e293b",
        mainBkg: "#1e293b",
        clusterBkg: "#0f172a",
        clusterBorder: "#334155",
      },
    });
    return mermaid;
  });
  return mermaidPromise;
}

function sanitizeMermaidChart(input: unknown): string {
  if (typeof input !== "string") {
    return "";
  }
  return input
    .replace(/<[\u2013\u2014]+>/g, "<-->")
    .replace(/[\u2013\u2014]+>/g, "-->")
    .replace(/<[\u2013\u2014]+/g, "<--")
    .trim();
}

export function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const rawId = React.useId();
  const baseId = React.useMemo(
    () => rawId.replace(/[^a-zA-Z0-9]/g, "") || "diagram",
    [rawId],
  );
  const renderCountRef = React.useRef(0);

  const normalizedChart = React.useMemo(
    () => sanitizeMermaidChart(chart),
    [chart],
  );

  const [svgContent, setSvgContent] = React.useState<string | null>(null);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(Boolean(normalizedChart));

  const anchorRef = React.useRef<HTMLDivElement>(null);
  const [isNear, setIsNear] = React.useState(false);

  React.useEffect(() => {
    const anchor = anchorRef.current;
    if (!anchor) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px" },
    );
    observer.observe(anchor);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    let isMounted = true;

    if (!normalizedChart || !isNear) {
      return () => {
        isMounted = false;
      };
    }

    renderCountRef.current += 1;
    const uniqueRenderId = `mermaid-${baseId}-${renderCountRef.current}`;

    async function renderDiagram() {
      try {
        const mermaid = await loadMermaid();
        const { svg } = await mermaid.render(uniqueRenderId, normalizedChart);

        if (isMounted) {
          if (typeof svg === "string" && svg.trim().length > 0) {
            setSvgContent(svg);
            setErrorMessage(null);
          } else {
            setSvgContent(null);
            setErrorMessage(
              "El motor Mermaid devolvió un diagrama vacío para esta entrada.",
            );
          }
        }
      } catch (err) {
        if (isMounted) {
          const msg =
            err instanceof Error
              ? err.message
              : "Error al renderizar la sintaxis del diagrama Mermaid.";
          setSvgContent(null);
          setErrorMessage(msg);
        }
      } finally {
        if (typeof document !== "undefined") {
          const leftoverTemp = document.getElementById(`d${uniqueRenderId}`);
          if (leftoverTemp) {
            leftoverTemp.remove();
          }
        }
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void renderDiagram();

    return () => {
      isMounted = false;
    };
  }, [baseId, normalizedChart, isNear]);

  const scrollerRef = React.useRef<HTMLDivElement>(null);

  // En pantallas estrechas el SVG no se encoge más allá de ~12 px de letra:
  // se desplaza de lado y arranca centrado.
  React.useEffect(() => {
    const scroller = scrollerRef.current;
    const svg = scroller?.querySelector("svg");
    if (!scroller || !svg?.viewBox.baseVal) return;
    svg.style.minWidth = `${Math.round(svg.viewBox.baseVal.width * 0.75)}px`;
    scroller.scrollLeft = (scroller.scrollWidth - scroller.clientWidth) / 2;
  }, [svgContent, isLoading]);

  if (!normalizedChart || errorMessage || (!isLoading && !svgContent)) {
    return (
      <Reveal amount={0.1} y={12}>
        <figure className="glass-card my-8 overflow-hidden rounded-2xl p-4 transition-colors duration-200 hover:border-emerald-500/40 sm:p-6">
          <div className="mb-3 flex items-center justify-between border-b border-slate-800/80 pb-2.5 font-mono text-xs text-slate-400">
            <span className="text-amber-400">
              {"// Diagrama de Arquitectura del Sistema (Fallback de Código)"}
            </span>
            <span className="text-indigo-300">Mermaid.js</span>
          </div>
          {errorMessage && (
            <p className="mb-3 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 font-mono text-xs text-amber-300">
              {errorMessage}
            </p>
          )}
          <pre className="overflow-x-auto rounded-xl border border-slate-800/90 bg-slate-950/90 p-4 font-mono text-xs leading-relaxed text-slate-200 [font-variant-ligatures:none]">
            <code>{normalizedChart}</code>
          </pre>
        </figure>
      </Reveal>
    );
  }

  return (
    <div ref={anchorRef}>
    <Reveal amount={0.1} y={12}>
      <figure className="glass-card my-8 overflow-hidden rounded-2xl p-4 transition-colors duration-200 hover:border-emerald-500/40 sm:p-6">
        <div className="mb-3 flex items-center justify-between border-b border-slate-800/80 pb-2.5 font-mono text-xs text-slate-400">
          <span className="text-cyan-400">
            {"// Diagrama de Arquitectura del Sistema"}
          </span>
          <span className="text-indigo-300">Mermaid.js</span>
        </div>
        {isLoading ? (
          <div className="flex h-44 items-center justify-center font-mono text-xs text-slate-400">
            <span>Inicializando esquema interactivo...</span>
          </div>
        ) : (
          <>
            <p className="mb-2 font-mono text-xs text-slate-400 md:hidden">
              Desliza hacia los lados para ver el diagrama completo.
            </p>
            <div
              ref={scrollerRef}
              tabIndex={0}
              role="group"
              aria-label="Diagrama de arquitectura, desplazable"
              className="overflow-x-auto py-2 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
              dangerouslySetInnerHTML={{ __html: svgContent ?? "" }}
            />
          </>
        )}
      </figure>
    </Reveal>
    </div>
  );
}
