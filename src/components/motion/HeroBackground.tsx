const TRACE_ROUTES = [
  "edge-left-upper",
  "M 0 110 H 92 V 210 H 188",
  "edge-left-lower",
  "M 0 470 H 72 V 370 H 164 V 310",
  "edge-right-mid",
  "M 1200 170 H 1100 V 290 H 1015 V 390 H 1200",
  "hero-orb-emerald",
  "hero-orb-cyan",
];

/** Trazas estáticas en los bordes del Hero. */
export function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      <div className="absolute -top-28 left-[18%] hidden h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.07)_0%,transparent_70%)] sm:block" />
      <div className="absolute -top-16 right-[14%] hidden h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.07)_0%,transparent_70%)] sm:block" />
      <svg viewBox="0 0 1200 600" fill="none" preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-slate-100">
        {TRACE_ROUTES.map((d) => (
          <path key={d} d={d} stroke="currentColor" strokeOpacity={0.08} strokeWidth={1} />
        ))}
      </svg>
    </div>
  );
}
