import { ChevronRightIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Contenido plegable nativo: accesible por teclado y presente en el HTML. */
export function Disclosure({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <details className={cn("group/disclosure", className)}>
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg font-mono text-xs font-semibold text-cyan-300 hover:text-cyan-200 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none [&::-webkit-details-marker]:hidden">
        <ChevronRightIcon
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform group-open/disclosure:rotate-90"
        />
        <span>{label}</span>
      </summary>
      <div className="space-y-3 pt-2">{children}</div>
    </details>
  );
}
