/** Cursor de terminal parpadeante. */
export function TerminalCursor({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`cursor-blink ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.15em] bg-cyan-300/90 ${className ?? ""}`}
    />
  );
}
