# Interbienes · Demo responsive con Angular standalone

Demo del portal inmobiliario **Interbienes** construida con Angular 18 (componentes
standalone, `@if` / `@for`, signals) y la paleta **Azul Rey**. Sin NgModules, sin
librerías de UI y sin imágenes locales: el logo es SVG puro.

## Cómo ejecutarla

```bash
npm install
npm start
```

Abre `http://localhost:4200`.

```bash
npm run build   # build de producción en dist/interbienes-demo
```

## Previews

![Vista de escritorio](docs/preview-desktop.png)

![Vista móvil](docs/preview-mobile.png)

## Estructura

```
src/
├── index.html                      # shell + fuentes (Inter, Plus Jakarta Sans)
├── main.ts                         # bootstrapApplication
├── styles.scss                     # reset, tipografía, .container, .btn, a11y
├── styles/_tokens.scss             # paleta, tipografía, sombras, breakpoints, mixin from()
└── app/
    ├── app.component.*             # composición de la página
    ├── core/
    │   ├── data/mock-properties.ts # 6 inmuebles ficticios (Bogotá / Medellín)
    │   └── models/                 # Property y SearchCriteria
    ├── shared/
    │   └── logo/                   # LogoComponent (SVG con currentColor)
    └── features/
        ├── header/                 # 1. Header sticky + menú móvil
        ├── hero/                   # 2. Hero con imagen y overlay
        ├── search-bar/             # 3. Buscador con tabs
        ├── stats-bar/              # 4. Cuatro métricas
        ├── property-card/          # 5. Tarjeta de inmueble
        ├── property-grid/          # 6. Grid de 6 tarjetas
        ├── cta-banner/             # 7. Banner de consignación
        └── footer/                 # 8. Footer
```

## Paleta

| Token         | Valor     | Uso                          |
| ------------- | --------- | ---------------------------- |
| `$primary`    | `#1E40FF` | Azul Rey, CTAs y acentos     |
| `$primary-dark` | `#1E3A8A` | Degradados y hover          |
| `$neutral-900` | `#0F172A` | Textos fuertes y footer     |
| `$neutral-600` | `#475569` | Textos secundarios          |
| `$neutral-100` | `#F1F5F9` | Fondos de sección            |
| `$white`      | `#FFFFFF` | Tarjetas y superficies       |

## Decisiones técnicas

- **Mobile-first**: cada SCSS parte del layout de una columna y sube con el mixin
  `from('sm' | 'md' | 'lg')`, definido en `_tokens.scss`.
- **Logo**: un único SVG con `fill="currentColor"`; el color lo decide el contenedor
  (`.header__logo` azul, `.footer__logo` blanco). `@Input() showSlogan` oculta la
  píldora y recorta el `viewBox` para que el logo no quede descuadrado: el footer
  la muestra (72 px) y el header la oculta, porque a 48 px la píldora sería
  ilegible.
- **Imágenes**: `<img>` normales con `loading="lazy"` (la del hero usa
  `fetchpriority="high"` por ser el LCP). Si Unsplash falla, la tarjeta cae a un
  placeholder estable de Picsum mediante `(error)`.
- **`track`**: cada `@for` usa una clave única (`property.id`, `link.id`, `tab`…)
  para evitar el error de claves duplicadas de Angular.
- **Accesibilidad**: skip link, `aria-expanded` en el menú, `aria-selected` en los
  tabs, `aria-pressed` en favoritos, `role="status"` en el resultado del buscador y
  `prefers-reduced-motion` respetado.
