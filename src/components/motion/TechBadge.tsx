export function TechBadge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`tech-badge inline-block max-w-full break-words ${className ?? ""}`}>
      {children}
    </span>
  );
}
