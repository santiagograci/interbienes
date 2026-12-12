# Interbienes · Portal inmobiliario (Angular 18 standalone)

Demo responsive del portal **Interbienes** con la paleta **Azul Rey**: componentes
standalone, `@if` / `@for`, signals y Angular Router.

## Cómo ejecutarla

```bash
npm install
npm start
```

Abre `http://localhost:4200`.

```bash
npm run build   # build de producción en dist/interbienes-demo
```

## Rutas

| Ruta         | Vista                | Contenido                                                    |
| ------------ | -------------------- | ------------------------------------------------------------ |
| `/`          | `HomeComponent`      | Hero, buscador, píldoras, cifras, destacados y consignación    |
| `/comprar`   | `ComprarComponent`   | Listado de inmuebles en venta                                 |
| `/arrendar`  | `ArrendarComponent`  | Listado de inmuebles en arriendo                              |
| `/comercial` | `ComercialComponent` | Oficinas y locales (5 inmuebles)                              |
| `/propiedad/:id` | `PropertyDetailComponent` | Ficha con galería, mapa y CTA de visita           |
| `/admin`     | `AdminDashboardComponent` | Tabla CRUD del inventario (requiere sesión)                |
| `/admin/login` | `AdminLoginComponent` | Login simulado con las credenciales del equipo                                 |
| `/admin/nuevo` · `/admin/editar/:id` | `PropertyFormComponent` | Alta y edición de inmuebles          |
| `/consignar` | `ConsignarComponent` | Formulario reactivo para dueños                               |
| `/nosotros`  | `NosotrosComponent`  | Historia, hitos y valores institucionales                     |
| `/pagos`     | `PagosComponent`     | Pagos Online con la pasarela Palomma y Zona Clientes          |
| `/contacto`  | `ContactoComponent`  | PQRS y datos de contacto                                      |
| `**`         | —                    | Redirige a `/`                                                |

El header y el footer viven en `AppComponent`, fuera del `router-outlet`, así que
se mantienen fijos en todas las vistas. Cada navegación ejecuta `window.scrollTo(0, 0)`.

## Datos reales de la compañía

- **Dirección**: Carrera 43 A #27 A Sur 86, Centro Ejecutivo La Casona - Oficina 302 - 4, Envigado, Antioquia, Colombia.
- **WhatsApp**: `573243004220` · **Celular**: `1573243004220` · **Fijo**: `+57 604 322 1922`
- **Correo**: `inmobiliaria@interbienes.co`

Estos datos viven en [footer.component.ts](src/app/features/footer/footer.component.ts) y
[contacto.component.ts](src/app/features/contacto/contacto.component.ts).

## Tema claro / oscuro

El botón sol/luna del header alterna la clase `.dark-theme` en `<html>`, guarda la
preferencia en `localStorage` (`interbienes-theme`) y respeta `prefers-color-scheme`
la primera vez. Un script inline en `index.html` aplica la clase antes del primer
paint para que no haya destello al recargar.

Los colores oscuros viven en `_tokens.scss` (`$dark-bg: #0b1120`,
`$dark-surface: #1e293b`, `$dark-text: #f8fafc`, `$dark-text-muted: #94a3b8`) y se
exponen como variables CSS (`--ib-bg`, `--ib-surface`, `--ib-text`, `--ib-accent`…)
en `styles.scss`, junto con los overrides por componente.

Dos notas de diseño:

- El logo de Interbienes va sobre una **placa blanca** (`border-radius: 8px`,
  `padding: 4px 8px`) en header y footer, porque el PNG trae fondo claro y así se ve
  intencional en ambos temas.
- La tarjeta de **Palomma permanece blanca** también en modo oscuro: es una decisión
  deliberada para transmitir confianza y certificación bancaria.

## Logo oficial

El logo se carga desde `https://images.wasi.co/empresas/b20260728052936.png` con
`height: 50px` en el header.

> **Nota de diseño:** el PNG trae un **fondo circular blanco sin transparencia**.

Por eso el footer **no** usa `filter: brightness(0) invert(1)`: al no haber canal
alfa, ese filtro convierte todo el archivo (incluido el círculo) en un disco blanco
liso y el logo desaparece. En su lugar el logo se apoya sobre una placa blanca
(`.footer__logo-plate`), que conserva los colores de marca y se lee perfecto sobre
`$neutral-900`. Si algún día suben una versión con transparencia, basta cambiar la
placa por el filtro.

## Buscador

Cuatro campos: **Municipio / Barrio** (Envigado, El Poblado, Laureles, Sabaneta,
Itagüí, Bello, Medellín), **Tipo de inmueble**, **Rango de precio** y **Código**
(`INT-001`).

Las búsquedas del hero y las píldoras de "búsquedas frecuentes" navegan al listado
con query params (`municipio`, `tipo`, `codigo`, `precio`); el listado los lee con
`ActivatedRoute` y llega con el buscador ya diligenciado.

## Previews

![Vista de escritorio](docs/preview-desktop.png)

![Vista móvil](docs/preview-mobile.png)

## Estructura

```
src/
├── index.html · main.ts · styles.scss
├── styles/_tokens.scss              # paleta, tipografía, sombras, mixin from()
└── app/
    ├── app.config.ts                # provideRouter + zone change detection
    ├── app.routes.ts                # mapa de rutas (lazy en las vistas internas)
    ├── app.component.*              # header + router-outlet + footer + chat
    ├── core/
    │   ├── data/mock-properties.ts  # 50 inmuebles (20 venta / 25 arriendo / 5 comercial)
    │   ├── data/price-ranges.ts     # rangos de precio por operación
    │   ├── models/                  # Property, SearchCriteria y PriceRange
    │   ├── services/                # PropertyService (signals + localStorage) y AuthService
    │   └── guards/admin.guard.ts    # protege /admin
    ├── shared/
    │   ├── logo/                    # logo oficial (PNG) + respaldo tipográfico
    │   ├── page-header/             # cabecera común de páginas internas
    │   ├── custom-select/           # select accesible con menú flotante
    │   └── theme-toggle/            # botón sol/luna + localStorage
    └── features/
        ├── home/ · listing/ · comprar/ · arrendar/ · pagos/
        ├── consignar/ · nosotros/ · contacto/
        ├── header/ · footer/
        ├── hero/ · search-bar/ · stats-bar/
        ├── property-detail/ · chatbot/
        ├── property-card/ · property-grid/ · cta-banner/
```

## Panel de administración

`/admin` está protegido por `adminGuard`; sin sesión redirige a `/admin/login`
(las credenciales están en AuthService). El dashboard lista los 50 inmuebles con
sus totales y permite crear, editar, publicar/despublicar y eliminar.

Todo pasa por `PropertyService`, que guarda el inventario en un `signal` y lo
persiste en `localStorage` (`interbienes-properties-v1`). Por eso un cambio en el
panel se refleja de inmediato en la portada, en `/comprar`, en `/arrendar` y en el
chat. El botón "Restaurar demo" vuelve a los 50 inmuebles originales.

## Pantallas de carga

`app-page-loader` recibe `type` y muestra una animación propia por vista:

| `type` | Vista | Animación |
| --- | --- | --- |
| `logo` | `/` y `/nosotros` | Logo sobre placa blanca con fade + pulse |
| `comprar` | `/comprar` y `/comercial` | Casa que se dibuja trazo a trazo |
| `arrendar` | `/arrendar` | Puerta que se abre en perspectiva |
| `consignar` | `/consignar` | Llave que gira sobre una tarjeta |
| `pagos` | `/pagos` | Tarjeta de pago que flota con su check |

Cada vista muestra el loader durante 1,5 s al entrar (`signal` + `setTimeout` en
`ngOnInit`). El header, además, anima sus enlaces con un subrayado que crece de
izquierda a derecha y un pulso suave en el botón "Publica tu inmueble".

## Catálogo y paginación

`mock-properties.ts` genera **50 inmuebles** desde una tabla de datos: 20 en venta,
25 en arriendo y 5 comerciales, distribuidos en Envigado, El Poblado, Laureles,
Sabaneta, Itagüí, Bello y Llanogrande. Cada uno recibe su código (`INT-001`…
`INT-050`), una foto acorde al tipo (casas al exterior, apartamentos al interior) y
seis quedan marcados con `isFeatured` para la portada.

Los listados muestran **12 por página** con paginador (Anterior / números /
Siguiente) y el contador "Mostrando 1-12 de 20 inmuebles", que se recalcula al
filtrar. El total depende de la operación: 20 en venta, 25 en arriendo y 5 en
comercial.

## Paleta

| Token           | Valor     | Uso                      |
| --------------- | --------- | ------------------------ |
| `$primary`      | `#1E40FF` | Azul Rey, CTAs y acentos |
| `$primary-dark` | `#1E3A8A` | Degradados y hover       |
| `$neutral-900`  | `#0F172A` | Textos fuertes y footer  |
| `$neutral-600`  | `#475569` | Textos secundarios       |
| `$neutral-100`  | `#F1F5F9` | Fondos de sección        |
| `$white`        | `#FFFFFF` | Tarjetas y superficies   |

## Decisiones técnicas

- **Router**: la home carga eager y las vistas internas con `loadComponent`; cada
  ruta declara `title`.
- **Selector personalizado**: `app-custom-select` reemplaza el `<select>` nativo de
  Municipio/Barrio y Tipo de inmueble, con menú flotante, check en la opción activa,
  cierre al hacer clic fuera (`HostListener`) y soporte de teclado (`Escape`).
- **Buscador con estado en la URL**: los filtros llegan por query params y el
  `SearchBarComponent` los recibe como `@Input`, de modo que lo que ves en el
  formulario coincide con lo que ves en el grid.
- **Tarjetas**: muestran `Código: INT-xxx` en gris suave, la foto hace
  `scale(1.02)` y la sombra se profundiza a `$shadow-lg` en hover. En las oficinas
  se oculta la especificación de habitaciones.
- **Pagos Online**: sección `app-pagos` en la home con la pasarela Palomma. El
  logo va sobre tarjeta blanca porque el SVG es oscuro (sobre fondo oscuro el
  wordmark desaparece) y los dos accesos abren el portal en pestaña nueva.
- **Detalle del inmueble**: `/propiedad/:id` con galería de 4 fotos, especificaciones,
  descripción, placeholder de mapa y "Agendar visita" por WhatsApp con el código del
  inmueble en el mensaje.
- **Skeletons**: los listados muestran tarjetas grises animadas durante 500 ms al
  cambiar de página o al filtrar, con una por tarjeta real de la página destino.
- **Asistente virtual**: `app-chatbot` guía en tres pasos (tipo → zona → operación),
  busca en el catálogo y responde con una mini-tarjeta enlazada al detalle. El acceso
  a WhatsApp quedó integrado en el pie del chat, así que ya no hay botón suelto.
- **Imágenes**: se usan semillas de Picsum (`picsum.photos/seed/intN/800/600`), por lo
  que cada inmueble conserva su foto y la galería tiene variantes estables.
- **Formularios**: reactive forms con validación, mensajes por regla y estado de
  confirmación; los errores aparecen tras tocar el campo (`.ng-invalid.ng-touched`).
- **Mobile-first**: cada SCSS parte de una columna y sube con el mixin
  `from('sm' | 'md' | 'lg')` definido en `_tokens.scss`.
- **Accesibilidad**: skip link, `aria-expanded` en el menú, `aria-selected` en los
  tabs, `aria-pressed` en favoritos, `role="status"` en los resultados y
  `prefers-reduced-motion` respetado.