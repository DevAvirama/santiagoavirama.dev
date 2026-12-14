import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Versiones de Link y useRouter que conservan el idioma activo.
export const { Link, usePathname, useRouter } = createNavigation(routing);
