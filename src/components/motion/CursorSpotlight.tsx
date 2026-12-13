"use client";

import * as React from "react";

/**
 * Luz que sigue al cursor: en el fondo (con un leve suavizado) y dentro de la
 * tarjeta bajo el puntero (`data-spotlight`). Solo con ratón y sin movimiento
 * reducido; escribe variables CSS, sin renderizar de nuevo.
 */
export function CursorSpotlight() {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const layer = ref.current;
    const media = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!layer || !media.matches) return;

    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let frame = 0;

    const step = () => {
      x += (targetX - x) * 0.2;
      y += (targetY - y) * 0.2;
      layer.style.setProperty("--x", `${x}px`);
      layer.style.setProperty("--y", `${y}px`);
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.5 ? requestAnimationFrame(step) : 0;
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (layer.dataset.on === undefined) {
        x = targetX;
        y = targetY;
        layer.dataset.on = "";
      }
      frame ||= requestAnimationFrame(step);

      // Las tarjetas anidadas se iluminan también en la contenedora.
      let card = (event.target as Element).closest<HTMLElement>("[data-spotlight]");
      while (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        card.style.setProperty("--my", `${event.clientY - rect.top}px`);
        card = card.parentElement?.closest<HTMLElement>("[data-spotlight]") ?? null;
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handleMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="cursor-light absolute inset-0">
      <div className="cursor-glow absolute inset-0" />
      <div className="cursor-dots absolute inset-0" />
    </div>
  );
}
