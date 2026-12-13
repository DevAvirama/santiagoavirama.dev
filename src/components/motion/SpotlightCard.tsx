import { cn } from "@/lib/utils";

/** Tarjeta base: solo responde al cursor con el borde, por CSS. */
export function SpotlightCard({
  children,
  as: Tag = "div",
  className,
}: {
  children: React.ReactNode;
  as?: "div" | "article";
  className?: string;
}) {
  return (
    <Tag
      className={cn(
        "relative h-full w-full overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-colors duration-200 hover:border-emerald-500/35 md:bg-slate-900/55 md:backdrop-blur-md",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
