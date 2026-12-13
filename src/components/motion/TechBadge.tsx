export function TechBadge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`inline-block max-w-full break-words ${className ?? ""}`}>
      {children}
    </span>
  );
}
