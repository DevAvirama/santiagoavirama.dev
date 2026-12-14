"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { CheckIcon, CopyIcon } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
}

/**
 * Isla cliente: copia el correo al portapapeles y confirma el resultado.
 */
export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const t = useTranslations("CopyEmail");
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return;
    const timeoutId = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timeoutId);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Fallback: no-op
    }
  };

  return (
    <button
      type="button"
      onClick={() => {
        void handleCopyEmail();
      }}
      aria-live="polite"
      className="max-lg:min-h-11 inline-flex items-center gap-1.5 overflow-hidden rounded-xl border border-slate-700/80 bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-cyan-400/50 active:scale-[0.97] hover:text-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-400/50 focus-visible:outline-none"
    >
      {/* Los dos estados comparten celda: uno sale mientras el otro entra. */}
      <span className="grid justify-items-center">
        <span
          aria-hidden={copied}
          className={`inline-flex items-center gap-1.5 [grid-area:1/1] transition-[opacity,translate,visibility] duration-300 motion-reduce:transition-none ${
            copied ? "invisible opacity-0 motion-safe:-translate-y-1.5" : ""
          }`}
        >
          <CopyIcon className="size-3.5 text-cyan-400" />
          <span>{t("copy")}</span>
        </span>
        <span
          aria-hidden={!copied}
          className={`inline-flex items-center gap-1.5 [grid-area:1/1] transition-[opacity,translate,visibility] duration-300 motion-reduce:transition-none ${
            copied ? "" : "invisible opacity-0 motion-safe:translate-y-1.5"
          }`}
        >
          <CheckIcon className="size-3.5 text-emerald-400" />
          <span className="text-emerald-300">{t("copied")}</span>
        </span>
      </span>
    </button>
  );
}
