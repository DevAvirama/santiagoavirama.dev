"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { DURATION, EASE_OUT_EXPO } from "@/components/motion/config";

let hasHydratedOnce = false;

/**
 * Transición sutil de entrada por cambio de ruta en App Router.
 * En la carga SSR inicial mantiene `opacity: 1` (`initial={false}`) para no
 * ocultar `<main>` antes de hidratar ni penalizar LCP; en navegaciones cliente
 * posteriores (`template.tsx` remonta) aplica fade + desplazamiento vertical.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    hasHydratedOnce = true;
  }, []);

  return (
    <motion.div
      key={pathname}
      initial={hasHydratedOnce ? { opacity: 0, y: 10 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DURATION.fast, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
}
