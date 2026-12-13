"use client";

import * as React from "react";
import { track } from "@vercel/analytics";

/**
 * Registra los clics en elementos con data-track (correo, LinkedIn, CV, repos).
 * Los eventos personalizados de Vercel requieren plan Pro o superior.
 */
export function ClickTracker() {
  React.useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("[data-track]");
      const name = link?.getAttribute("data-track");
      if (name) track(name);
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
