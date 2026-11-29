# Ink & Signal — dirección de arte v2

Ink & Signal es la dirección de arte de la v2 del design system. La referencia viva es el Explorer (`apps/docs`, publicado en `https://ds.allfit.one`): los fundamentos y los componentes que se ven allí son la implementación de estos principios.

El showcase estático original (`design/ink-and-signal.html`, el concepto aplicado a 12 pantallas del producto) se retiró del Explorer y ya no se publica; queda en el historial de git.

## Principios

1. **Tinta y señal.** Superficies sólidas de ink desaturado, sin bordes repetidos. Un solo bloque cyan degradado por pantalla (el "signal"): lo que importa ahora — el entreno de hoy, el timer de descanso, la clase destacada. Nada más compite.
2. **Glass solo para chrome.** El material translúcido (blur) se reserva para tab bars, top bars y overlays flotantes — nunca para cards de contenido.
3. **Tipografía con carácter.** Barlow Condensed en grande y mayúsculas para títulos y métricas (con cifras tabulares); la palabra clave en *itálica cyan*. Manrope para UI.
4. **Firma gráfica.** Línea de pulso (EKG) como motivo de marca, numerales fantasma outline, anillos con tick-marks tipo bisel deportivo, textura de puntos sutil en bloques cyan.
5. **Dark y light comparten tokens.** El bloque cyan funciona idéntico en ambos temas; el acento textual pasa de cyan (dark) a teal profundo (light) por contraste WCAG.

Los tokens que implementan esta dirección viven en `@allfitone/tokens` (`gradient`, `material`, paletas semánticas v2, `typographyRole.data`, `semanticRadius.action`).
