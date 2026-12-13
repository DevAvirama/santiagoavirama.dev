interface StatusPulseProps {
  /** Clase de color de fondo, p. ej. `bg-emerald-400`. */
  colorClassName?: string;
  /** Clase de tamaño, p. ej. `size-2`. */
  sizeClassName?: string;
  /** Sombra luminosa del punto central. */
  glowClassName?: string;
  className?: string;
}

/** Punto de estado activo. */
export function StatusPulse({
  colorClassName = "bg-emerald-400",
  sizeClassName = "size-2",
  glowClassName = "shadow-[0_0_8px_rgba(52,211,153,0.9)]",
  className,
}: StatusPulseProps) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 ${sizeClassName} ${className ?? ""}`}
    >
      <span className={`status-ping absolute inset-0 rounded-full ${colorClassName}`} />
      <span
        className={`relative inline-flex rounded-full ${sizeClassName} ${colorClassName} ${glowClassName}`}
      />
    </span>
  );
}
