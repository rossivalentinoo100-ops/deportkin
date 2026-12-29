# DEPORTKIN · Sitio web

Sitio estático (HTML + CSS + JS con módulos), sin dependencias ni build.
Para verlo localmente: `preview_start deportkin` (puerto 8770), o cualquier servidor estático en esta carpeta.

## Dónde se edita cada cosa

| Qué | Archivo |
|---|---|
| WhatsApp, dirección, mapa, horarios, redes, sistema de turnos | `js/config.js` |
| Textos del consultorio, fotos del local, equipo, servicios, categorías y productos | `js/data.js` |
| Colores, tipografías y estilos | `css/styles.css` (variables en `:root`) |
| Estructura de secciones y SEO (title, description, Open Graph, JSON-LD) | `index.html` |

Todo lo que está vacío se muestra como «a confirmar» y las imágenes faltantes aparecen como un marco que indica qué foto va.

## Contenido pendiente

- **Logo original**: el actual (`img/logo-provisorio.png`) está recortado del mockup y tiene baja resolución. Reemplazar por el archivo original (SVG o PNG transparente) y actualizar `config.brand.logo` y las rutas en `index.html`.
- **Foto del hero**: `img/hero-atleta-provisorio.webp` sale del mockup (baja resolución) y la silueta está trazada a mano con `clip-path` en `.hero__athlete`. Con la foto original, lo ideal es un PNG/WebP con el atleta ya recortado (fondo transparente): en ese caso se quitan `clip-path` y `mask` y se ajustan `--ph-w`, `--ph-x` y `--ph-y`.
- Accesos del hero (`heroHighlights` en `js/data.js`): tomados del mockup, confirmar que coinciden con los servicios reales.
- Servicios reales (nombre, descripción, duración, modalidad, imagen).
- Profesionales (nombre, especialidad, matrícula, foto).
- Fotos del establecimiento (4 espacios).
- Confirmar qué productos van como destacados (`featured` en la lista `catalog` de `js/data.js`).
- Dirección, horarios y redes.
- **Al lanzar**: borrar `<meta name="robots" content="noindex, nofollow">` de `index.html`; mientras esté, Google no muestra la página.
- Dominio definitivo (`<link rel="canonical">` y `og:image` en `index.html`).

## Funcionamiento actual (sin funciones simuladas)

- **Tienda**: filtros por categoría, búsqueda, orden y ficha de producto funcionan sobre `data.js`. La compra se hace **por consulta de WhatsApp**: no se publican precios y no hay carrito ni pago.
- **Turnos**: el formulario arma un mensaje de WhatsApp si hay número configurado. Si no hay número, avisa que la solicitud online no está conectada y no envía nada.

## Preparado para crecer

- **Base de datos / admin de productos / inventario**: `data.js` exporta objetos con forma de API (`id`, `sku`, `stock`, `images`, `featured`). Reemplazar los arrays por un `fetch` a la API mantiene el resto del código.
- **Turnos**: `config.booking.provider` admite `'external'` (abre Calendly, Google Calendar, etc.) o `'api'` (POST a `endpoint` con los datos del formulario).
- **Pagos**: `config.commerce.checkout` reservado para Mercado Pago u otra pasarela.
- **SEO de productos**: cuando exista un backend, conviene generar las fichas del lado del servidor (una URL por producto) para que se indexen.
