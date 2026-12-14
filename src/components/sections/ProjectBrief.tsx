import { useTranslations } from "next-intl";
import type { ProjectItem } from "@/types/portfolio";

const ROWS = ["problem", "contribution", "result"] as const;

export function ProjectBrief({ brief }: { brief: ProjectItem["brief"] }) {
  const t = useTranslations("Brief");

  return (
    <dl className="space-y-2 text-sm leading-relaxed">
      {ROWS.map((key) => (
        <div key={key}>
          <dt className="font-mono text-xs tracking-wider text-cyan-400 uppercase">{t(key)}</dt>
          <dd className="text-slate-300">{brief[key]}</dd>
        </div>
      ))}
    </dl>
  );
}
