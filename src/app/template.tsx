"use client";

import * as React from "react";

let hasHydratedOnce = false;

/**
 * Entrada al cambiar de ruta. La carga inicial llega sin animar para no
 * retrasar el LCP.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const [animate] = React.useState(() => hasHydratedOnce);

  React.useEffect(() => {
    hasHydratedOnce = true;
  }, []);

  return <div className={animate ? "page-enter" : undefined}>{children}</div>;
}
