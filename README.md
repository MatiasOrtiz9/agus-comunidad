# MATI / STUDIO — Landing premium

Landing cinematográfica oscura, inspirada en Creator Club / Alto Nivel.
Stack: HTML + CSS + JS vanilla. Cero dependencias, 100% responsive, mobile-first.

## Estructura

```
proyecto-edicion-mati/
├── index.html      # marcado de toda la landing
├── styles.css      # tokens, glassmorphism, glow, animaciones
├── script.js       # scroll-reveal, parallax, hover spotlight
└── README.md
```

## Cómo correrlo

Abrí `index.html` en el navegador. No requiere build.
Para ver bien las fuentes Fontshare y los blend modes: usar Chrome / Edge / Safari modernos.

## Integrar la animación de After Effects

El hero ya tiene un slot pensado para tu animación. Está dentro de `.hero__ae`
en `index.html` y mantiene:

- `mix-blend-mode: screen` → fusiona la animación con el fondo oscuro
- Máscara radial degradada (`.hero__ae-mask`) → la animación se desvanece naturalmente
- Capa de blur sutil (`.hero__ae-blur`) → suaviza los bordes
- `opacity: .55` y saturación bumped → look cinematográfico premium

### Opción A — exportar como video (recomendado, peso bajo)
1. Renderizá la animación AE como `MP4 (H.264)` o mejor `WebM (VP9)` con fondo negro o transparente.
2. Colocá el archivo en la raíz del proyecto, por ejemplo `assets/hero-ae.mp4`.
3. Editá `index.html` línea ~50 — agregá el `src`:

```html
<video class="hero__ae-video" autoplay muted loop playsinline
       src="assets/hero-ae.mp4"></video>
```

> Si la animación tiene fondo oscuro, dejar `mix-blend-mode: screen` (en `styles.css`).
> Si tiene fondo claro, cambiar a `mix-blend-mode: lighten` o `multiply`.
> Si exportás con alpha (WebM VP9 + alpha o HEVC alpha), podés quitar el blend mode.

### Opción B — Lottie (JSON)
1. Exportá desde AE con [Bodymovin](https://aescripts.com/bodymovin/).
2. Agregá `<script src="https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js"></script>` antes de `script.js`.
3. Reemplazá el `<video>` por `<div id="hero-lottie" class="hero__ae-video"></div>`.
4. En `script.js`:

```js
lottie.loadAnimation({
  container: document.getElementById("hero-lottie"),
  renderer: "svg",
  loop: true,
  autoplay: true,
  path: "assets/hero-ae.json",
});
```

## Customización rápida

Los tokens viven en `:root` dentro de `styles.css`:

- `--violet`, `--blue`, `--purple` → paleta de glow
- `--bg`, `--bg-2` → fondo
- `--font-display`, `--font-body` → tipografías
- `--radius` → curvatura general
- `--maxw` → ancho máximo del contenido

## Tipografías

Cargadas desde Fontshare:
- **Clash Display** (display, headlines)
- **Satoshi** (body)

Si querés cambiar a Neue Montreal o General Sans: editá el `<link>` de Fontshare en `index.html`
y la variable `--font-display` / `--font-body` en `styles.css`.

## Performance

- Sin frameworks, sin librerías → first paint inmediato
- Imágenes pesadas reemplazables por `<img loading="lazy">`
- Animaciones respetan `prefers-reduced-motion`
- Grain como SVG inline (no descarga extra)
