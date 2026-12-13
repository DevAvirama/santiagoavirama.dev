import { CursorSpotlight } from "@/components/motion/CursorSpotlight";
import { ScrollLinked } from "@/components/motion/ScrollLinked";

interface RailCoordinate {
  id: string;
  label: string;
  top: string;
  side: "left" | "right";
}

const RAIL_COORDINATES: RailCoordinate[] = [
  { id: "coord-01", label: "01 // ARCHITECTURE", top: "16%", side: "left" },
  { id: "coord-02", label: "02 // STACK", top: "40%", side: "right" },
  { id: "coord-03", label: "03 // CREDENTIALS", top: "64%", side: "left" },
];

const RAIL_TICKS = ["12%", "28%", "46%", "62%", "78%", "92%"] as const;

/** Fondo global: cuadrícula de puntos, luz del cursor y rieles decorativos. */
export function GlobalBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* 1. Cuadrícula de puntos base en todo el fondo (26px, opacidad 0.11) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.11) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />

      <CursorSpotlight />

      <ScrollLinked className="orb-left absolute top-[14%] -left-40 hidden h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.055)_0%,transparent_70%)] md:block" />
      <ScrollLinked className="orb-right absolute top-[48%] -right-40 hidden h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.055)_0%,transparent_70%)] md:block" />

      {/* 3. Rieles arquitectónicos decorativos en el fondo fijo (Desktop xl+) */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-full max-w-7xl -translate-x-1/2 border-x border-slate-800/45 xl:block">
        {/* Progreso de lectura en el riel izquierdo */}
        <ScrollLinked className="rail-progress absolute top-0 bottom-0 -left-px w-[1.5px] origin-top bg-gradient-to-b from-emerald-400/60 via-emerald-500/40 to-cyan-400/50 shadow-[0_0_8px_rgba(16,185,129,0.45)]" />

        {/* Marcas de intersección (+) y ticks horizontales */}
        {RAIL_TICKS.map((top) => (
          <div key={top} style={{ top }} className="absolute inset-x-0">
            <span className="absolute -left-1 flex -translate-y-1/2 items-center">
              <span className="h-px w-2 bg-emerald-500/15" />
              <span className="-ml-1 font-mono text-[10px] leading-none text-emerald-400/25">
                +
              </span>
            </span>
            <span className="absolute -right-1 flex -translate-y-1/2 items-center">
              <span className="-mr-1 font-mono text-[10px] leading-none text-emerald-400/25">
                +
              </span>
              <span className="h-px w-2 bg-emerald-500/15" />
            </span>
          </div>
        ))}

        {/* Coordenadas técnicas y nodos de conexión SVG en ambos rieles */}
        {RAIL_COORDINATES.map((coord) => {
          const isLeft = coord.side === "left";
          return (
            <div
              key={coord.id}
              style={{ top: coord.top }}
              className={`absolute flex -translate-y-1/2 items-center gap-2 ${
                isLeft
                  ? "-left-3 -translate-x-full flex-row-reverse"
                  : "-right-3 translate-x-full"
              }`}
            >
              <svg
                width="22"
                height="12"
                viewBox="0 0 22 12"
                fill="none"
                className="text-emerald-400/25"
              >
                <path
                  d={isLeft ? "M 22 6 H 8 L 4 2" : "M 0 6 H 14 L 18 2"}
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <circle
                  cx={isLeft ? 3 : 19}
                  cy="2"
                  r="1.75"
                  fill="currentColor"
                />
              </svg>
              <span className="font-mono text-[10px] tracking-[0.18em] whitespace-nowrap text-slate-400/30">
                {coord.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
