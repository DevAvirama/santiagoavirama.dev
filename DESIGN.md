---
name: santiagoavirama.dev
description: Portafolio oscuro tipo terminal, sobrio y verificable
colors:
  background: "#020617"
  surface: "#0f172a"
  popover: "#090e1f"
  text: "#f8fafc"
  text-muted: "#94a3b8"
  border: "#1e293b"
  cyan: "#38bdf8"
  indigo: "#818cf8"
  emerald: "#34d399"
typography:
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
rounded:
  md: "12px"
---

# Design System: santiagoavirama.dev

## Overview

**Creative North Star: "La terminal de un ingeniero"**

Oscuro, preciso y legible. El contenido comprobable va primero; los efectos acompañan y no compiten.

## Colors

- **Fondo** (`background`, `surface`): azul casi negro; las tarjetas se separan por tono y borde.
- **Cian** (`cyan`): enlaces, foco y acciones. **Índigo** (`indigo`): pareja del cian en el botón principal.
- **Esmeralda** (`emerald`): estado activo y PorciTech.

## Typography

Inter para títulos y lectura. JetBrains Mono para rótulos, metadatos y código. El texto de lectura va alineado a la izquierda y ningún texto funcional baja de 12 px.

## Elevation & Depth

Profundidad por tono y borde de 1 px. El brillo de color solo aparece al pasar el cursor y en los puntos de estado.

## Shapes

Esquinas de 12 px en botones y 16 a 24 px en tarjetas. Píldoras para estados y etiquetas.

## Components

- **Botón principal:** degradado cian a índigo, texto oscuro, 44 px de alto. Uno por bloque.
- **Botón secundario:** `.glass-card`, borde sutil, 44 px de alto.
- **Tarjeta:** `.glass-card`; borde cian al pasar el cursor.
- **Etiqueta técnica:** mono, borde fino.

## Do's and Don'ts

### Do:

- **Do** un solo llamado principal por pantalla: contactar.
- **Do** foco visible en cian.
- **Do** color sólido en títulos y subtítulos.

### Don't:

- **Don't** añadir halos de color en reposo.
- **Don't** usar degradado en texto, salvo el nombre en la portada.
- **Don't** justificar texto.
- **Do** movimiento ambiental suave: luces del hero, luz que sigue al cursor, entradas al hacer scroll (una vez, 450 ms), punto de disponibilidad y cursor de terminal.
- **Do** apagar todo movimiento con `prefers-reduced-motion` y animar con CSS, sin librerías de animación.
- **Don't** animar lo que se use con teclado ni retrasar el contenido visible al cargar.
- **Don't** mostrar métricas o afirmaciones sin respaldo.
