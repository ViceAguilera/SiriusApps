# AppSirius — tokens de diseño (maqueta T1)

Fuente: `maqueta/index.html` (todo está como variables CSS: los comunes en `:root`, líneas 15-21; los de cada estilo en `[data-style="a|b|c"]`, líneas 23-64).
Este archivo los deja listos para pasarlos a `tailwind.config` / `@theme` en el Astro (T2–T3) y a IO.
**Aprobado (11 dic 2026), incluidos los ambientes de Portfolio y Tools: dirección A · Noche, botones «Ícono» y clientes «Lengüeta + menú»** (sección 3.1). B y C quedan abajo solo como registro; la maqueta ya no las ofrece.

Abrir la maqueta: `maqueta/index.html` (o con `?mov=reducido` para ver el movimiento reducido).

---

## 1. Comunes a las tres direcciones

### Espaciado (base 4 px)

| Token | Valor | Uso |
|---|---|---|
| `--s-1` | 4px | separación mínima (nombre ↔ descripción) |
| `--s-2` | 8px | separación entre ítems de lista, ícono ↔ texto |
| `--s-3` | 12px | espacio de la cuadrícula de apps |
| `--s-4` | 16px | relleno de tarjeta en móvil, margen lateral en móvil |
| `--s-5` | 24px | relleno de tarjeta en escritorio |
| `--s-6` | 32px | margen lateral en escritorio, título → cuadrícula |
| `--s-7` | 48px | aire superior en móvil |
| `--s-8` | 64px | — (reserva) |
| `--s-9` | 96px | — (reserva) |

Contenedor: `max-width: 1120px`. Cuadrícula: 4 columnas ≥ 961px, 2 columnas por debajo (también en móvil).

### Movimiento

| Token | Valor | Uso |
|---|---|---|
| `--ease-out` | `cubic-bezier(.22,1,.36,1)` | todo lo que entra o responde al puntero |
| `--ease-drawer` | `cubic-bezier(.32,.72,0,1)` | cajón de Clientes (curva tipo hoja iOS) |
| `--dur-press` | 120ms | `:active` (escala .97–.985) |
| `--dur-hover` | 180ms | borde, fondo y elevación (−2px) de la tarjeta |
| `--dur-caption` | 160ms | cambio del título al cambiar de app |
| `--dur-amb` | 700ms | fundido entre ambientes |
| `--dur-drawer` | 320ms | abrir/cerrar el cajón |

Movimiento continuo del ambiente (solo con movimiento normal): deriva 22 s, flotación 9–13 s, cinta de texto 70–90 s, corredor en la pista 6 s, disco 48 s, centelleo 3,2 s, curva de Contabilidad que se dibuja en 1,6 s al entrar. Las animaciones de las capas ocultas quedan en pausa.

**Movimiento reducido** (`prefers-reduced-motion: reduce`, o el control «Reducido» de la maqueta): el ambiente **sí cambia** (fundido de opacidad de 240 ms), pero sin animaciones, sin elevación de tarjetas, sin desplazamiento del título y con el cajón apareciendo por opacidad (200 ms) en vez de deslizarse.

### Capas (z-index)

| Token | Valor | Capa |
|---|---|---|
| `--z-amb` | 0 | ambiente (fijo, detrás de todo, `pointer-events: none`) |
| `--z-main` | 10 | contenido |
| `--z-header` | 20 | cabecera |
| `--z-dev` | 40 | barra de controles de la maqueta (no va al producto) |
| `--z-scrim` | 50 | velo del cajón |
| `--z-drawer` | 60 | cajón de Clientes |
| `--z-toast` | 70 | aviso |

### Interacción

- Mouse: pasar sobre una app cambia el ambiente; salir de la cuadrícula vuelve al ambiente base (no vuelve entre tarjeta y tarjeta, para que no parpadee).
- Táctil: el **primer toque** elige la app (cambia el ambiente y muestra «Toca de nuevo para abrir →»); el segundo la abre. Tocar fuera vuelve a la base.
- Teclado: el foco cambia el ambiente igual que el hover. Atajos 1–3 previsualizados (idea de «A futuro»).
- Tools: apagada (borde punteado, gris, sin cursor de enlace, interruptor en «off»), pero su ambiente se puede previsualizar.

---

## 2. Ambientes por app

| Ambiente | Motivo (A y B: dibujo SVG) | Motivo (C: texto) | Estado |
|---|---|---|---|
| base | cielo con estrellas y Sirius con destello | `sirius · α canis majoris · −1,46 mag…` | propuesta |
| Contabilidad | libro mayor (renglones y margen), curva que sube, pilas de monedas | montos, IVA, presupuesto | decidido (dinero y finanzas) |
| Ejercicio | pista de atletismo con un corredor que da la vuelta, disco de 20 kg | series, ritmo /km, RPE | decidido (pesas y trote) |
| Portfolio | **propuesta:** plano/mesa de trabajo — cuadrícula de plano, ventanas de navegador con maquetas, cursor | proyectos, stack | por elegir |
| Tools | **propuesta:** taller en pausa — puntos de banco, tuercas hexagonales, `> tools --estado · en pausa_` | «próximamente · en pausa» | por elegir |

Cada ambiente usa el color de su app (`--c-*`) para el lavado de color (dos degradados radiales, `--wash` / `--wash-2`) y para el motivo (`--motif-opacity` en A/B, `--type-opacity` en C).

---

## 3. Las tres direcciones

### A · Noche (observatorio)

Oscuro azul noche, tarjetas de vidrio esmerilado, ambientes con resplandor. El más «Proton apps».

| Token | Valor |
|---|---|
| `--bg` | `#07090f` |
| `--surface` / `--surface-hover` | `rgba(255,255,255,.045)` / `.08` |
| `--line` / `--line-strong` | `rgba(255,255,255,.09)` / `.18` |
| `--text` / `--text-muted` / `--text-faint` | `#e9edf5` / `#9aa3b5` / `#5d6578` |
| `--c-base` | `#cfe0ff` |
| `--c-conta` | `#3ddc97` |
| `--c-ejer` | `#ff8a4c` |
| `--c-port` | `#9aa8ff` |
| `--c-tools` | `#a7a08f` |
| Tipografía | Geist (todo), Geist Mono (URLs, subtítulos) |
| Nombre de app | 17px / 600 / −0,01em |
| Título | `clamp(28px, 4.2vw, 48px)` / 500 / −0,03em |
| Radios | tarjeta 16px · UI 10px · ícono 10px |
| Efectos | `backdrop-filter: blur(14px)`; lavado 30% / 16%; motivo .55 |

### 3.1 Componentes elegidos sobre A

**Marca «sirius apps».** `clamp(26px, 2.6vw, 34px)` / 600 / −0,035em; «apps» al mismo tamaño en peso 400 y `--text-muted`; estrella de 0,9em con brillo `drop-shadow(0 0 10px --c-base 60%)`.

**Botones de app · Ícono** (lanzador tipo pantalla de inicio, sin tarjeta):

| Token | Valor |
|---|---|
| Ícono | 112px (84px en móvil) · radio 30px (22px) · glifo 48px (38px) |
| Relleno | `linear-gradient(160deg, acento 36% sobre #0c1020, acento 8% sobre #07090f 75%)` |
| Borde / brillo | borde acento 30%; `inset 0 1px 0 rgba(255,255,255,.16)`; sombra `0 18px 40px -20px` acento 70% |
| Hover | sube 6px y escala 1,04 en 260ms; sombra `0 28px 60px -18px` acento 85% + anillo acento 55% |
| Seleccionada (toque) | anillo de 2px del acento |
| Apagada (Tools) | sin relleno, borde punteado `--line-strong`, gris al 60% |
| Nombre | 19px (17px en móvil) / 600; descripción 13px, máx. 24ch, centrada |
| Respaldo | la cuadrícula lleva un velo `radial-gradient(closest-side, rgba(7,9,15,.6), …, transparent)` para que el ambiente no compita con el texto |

**Clientes · Lengüeta + menú.** Lengüeta vertical fija en el borde derecho (centrada; en móvil sube a la altura de la marca y se pone horizontal), con un punto por cliente: lleno con el color del cliente si está disponible y hueco si está «próximamente». Al tocarla abre un menú compacto de 320px a su lado (en móvil cae bajo ella a todo el ancho), vidrio `rgba(12,15,24,.92)` + `blur(18px)`, radio 18px, sin oscurecer la página; entra con escala ,97 → 1 y opacidad en 200ms. Se cierra con la X, Escape o tocando fuera, y el foco vuelve a la lengüeta. Color por cliente (`--cc`): Cult Collection Cut `#d9b26a`, Uñas Jei `#f29bbd`.

### B · Papel (cuaderno)

Claro, papel cálido, títulos en serif con la app en cursiva de su color; fichas con sombra dura del color de la app al pasar.

| Token | Valor |
|---|---|
| `--bg` | `#f2eee5` |
| `--surface` / `--surface-hover` | `#fbf9f4` / `#ffffff` |
| `--line` / `--line-strong` | `rgba(28,26,23,.14)` / `.32` |
| `--text` / `--text-muted` / `--text-faint` | `#1c1a17` / `#5f5a50` / `#8f897d` |
| `--c-base` | `#1c1a17` |
| `--c-conta` | `#1d7a4c` |
| `--c-ejer` | `#c2410c` |
| `--c-port` | `#3a44a6` |
| `--c-tools` | `#7a6c4d` |
| Tipografía | Instrument Serif (títulos, nombres), Geist (texto), Geist Mono (URLs) |
| Nombre de app | 30px / 400 (23px en móvil) |
| Título | `clamp(34px, 5.2vw, 64px)` / 400, nombre de la app en cursiva |
| Radios | tarjeta 4px · UI 4px · ícono redondo |
| Efectos | sin blur; hover `3px 3px 0` del color de la app; lavado 14% / 8%; motivo .5 |

### C · Mono por grupo (terminal)

Negro, todo en monoespaciada, cada app con su barra de color a la izquierda (crece entera al pasar). Los ambientes son texto grande que corre bajo la cuadrícula. Es el más cercano al «estilo A + B, mono con colores por grupo» del rediseño de Ejercicio.

| Token | Valor |
|---|---|
| `--bg` | `#0a0a0a` |
| `--surface` / `--surface-hover` | `#111111` / `#161616` |
| `--line` / `--line-strong` | `#242424` / `#3a3a3a` |
| `--text` / `--text-muted` / `--text-faint` | `#ededed` / `#a1a1a1` / `#6b6b6b` |
| `--c-base` | `#ededed` |
| `--c-conta` | `#22d36b` |
| `--c-ejer` | `#ff6a2b` |
| `--c-port` | `#7d8bff` |
| `--c-tools` | `#8f8f8f` |
| Tipografía | JetBrains Mono (todo) |
| Nombre de app | 15px / 700 |
| Título | `clamp(22px, 3vw, 34px)` / 500 |
| Radios | 0 en todo |
| Efectos | sin blur; barra de 3px del color de la app; lavado 12%; texto del ambiente `clamp(36px, 5vw, 72px)` al 13–22% del color |

---

## 4. Por confirmar

- URLs reales de cada app (las de la maqueta son marcadores: `contabilidad.iamsirius.cl`, `ejercicio.iamsirius.cl`, `iamsirius.cl`).
- Las fuentes se cargan de Google Fonts en la maqueta; en el Astro conviene auto-hospedarlas.
