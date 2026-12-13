import type { ProjectItem } from "@/types/portfolio";

const ROWS = [
  ["problem", "Problema"],
  ["contribution", "Qué hice"],
  ["result", "Resultado"],
] as const;

export function ProjectBrief({ brief }: { brief: ProjectItem["brief"] }) {
  return (
    <dl className="space-y-2 text-sm leading-relaxed">
      {ROWS.map(([key, label]) => (
        <div key={key}>
          <dt className="font-mono text-[11px] tracking-wider text-cyan-400 uppercase">{label}</dt>
          <dd className="text-slate-300">{brief[key]}</dd>
        </div>
      ))}
    </dl>
  );
}
