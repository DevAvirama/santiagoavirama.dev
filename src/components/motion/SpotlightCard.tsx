import { cn } from "@/lib/utils";

/** Tarjeta base: borde al pasar el cursor y luz que lo sigue (`CursorSpotlight`). */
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
      data-spotlight=""
      className={cn(
        "relative h-full w-full overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-[border-color,background-color,box-shadow,translate] duration-300 hover:border-emerald-500/35 hover:shadow-[0_0_28px_-8px_rgba(16,185,129,0.16),inset_0_1px_0_0_rgba(255,255,255,0.1)] md:bg-slate-900/55 md:backdrop-blur-md motion-safe:md:hover:-translate-y-0.5",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
