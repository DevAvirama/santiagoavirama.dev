/** Trazas de los bordes del hero, cada una con un pulso que la recorre. */
const TRACE_ROUTES = [
  { d: "M 0 110 H 92 V 210 H 188", dash: "36 280", from: 316, to: -36, duration: 9, delay: 0, color: "rgba(16, 185, 129, 0.35)" },
  { d: "M 0 470 H 72 V 370 H 164 V 310", dash: "28 290", from: 318, to: -28, duration: 11, delay: 2.5, color: "rgba(34, 211, 238, 0.3)" },
  { d: "M 1200 170 H 1100 V 290 H 1015 V 390 H 1200", dash: "40 380", from: 420, to: -40, duration: 12, delay: 1.2, color: "rgba(16, 185, 129, 0.32)" },
];

export function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      <div className="hero-orb-a absolute -top-28 left-[18%] hidden h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.07)_0%,transparent_70%)] sm:block" />
      <div className="hero-orb-b absolute -top-16 right-[14%] hidden h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.07)_0%,transparent_70%)] sm:block" />
      <svg viewBox="0 0 1200 600" fill="none" preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-slate-100">
        {TRACE_ROUTES.map((route) => (
          <g key={route.d}>
            <path d={route.d} stroke="currentColor" strokeOpacity={0.08} strokeWidth={1} />
            <path
              d={route.d}
              className="trace-pulse"
              stroke={route.color}
              strokeWidth={1.25}
              strokeLinecap="round"
              strokeDasharray={route.dash}
              style={
                {
                  "--from": route.from,
                  "--to": route.to,
                  "--duration": `${route.duration}s`,
                  "--delay": `${route.delay}s`,
                } as React.CSSProperties
              }
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
