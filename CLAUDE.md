# Puntalsa web · guía del proyecto

Sitio estático (HTML + CSS + JS, sin build) de Puntalsa, Guatemala: andamios, puntales, encofrado y equipo de obra.
Publicado con GitHub Pages desde `main` (raíz). Este repositorio es la fuente de verdad del sitio.

## Archivos
- Páginas: `index.html` y una landing por producto (`andamio-*.html`, `puntales-telescopicos.html`, `encofrado-y-cimbra.html`, `sistema-easydeck.html`, `elevador-personal-y-carga.html`, `torre-grua.html`).
- `contacto.html`: formulario "Escríbenos" (cada cotización va por FormSubmit a un vendedor al azar: ventas1, ventas2 o ventas3, codificados en `site.js` y nunca visibles en el sitio; quien prefiera WhatsApp usa el botón), correo de contacto gcomercial@puntalsa.com, canales, catálogo y mapa con el pin exacto (Google Maps `maps.app.goo.gl/tz1N9YJ3KxGXFpER9`, Waze `waze.com/ul/h9fxdtw9mg`, coordenadas 14.5386403,-90.4593254).
- `assets/site.css` y `assets/site.js`: menú de productos (lista `MENU` replicada en el HTML de cada página), menú móvil, catálogo PDF, formulario de cotización (abre WhatsApp, número 50266446325) y blog de la homepage.
- Catálogo: `assets/catalogo-puntalsa-2026.pdf` (versión comprimida del original de 36 MB). Se descarga tras pedir nombre y correo (modal en todas las páginas y formulario en Contacto); cada solicitud llega por FormSubmit a gcomercial@puntalsa.com.
- Al cambiar `site.css` o `site.js`, subir el `?v=` con que los enlazan todas las páginas (evita que el navegador use la versión vieja).
- `assets/img/`: fotos y logos ya recortados y optimizados.
- `_diseno/`: respaldo de los artboards de Claude Design (`.dc.html` + `canvas.json`), solo referencia.

## Estilo y preferencias de la clienta
- Paleta: rojo #ca292c, negro #111315, grises #494949 / #d0d0cd / #e4e4e0 / #f4f4f2 / #eaeae7. Nada fuera de paleta (el rosa fue rechazado).
- Tipografías: Archivo (titulares/texto) e IBM Plex Mono (etiquetas pequeñas en mayúsculas).
- Textos en español, concisos y poco técnicos; el detalle técnico se remite a "pide la ficha técnica".
- No repetir información entre secciones ni entre tarjetas: si un dato es común, va una sola vez.
- Logos de marcas aliadas (Layher, Villalta, SIRL) en sus colores originales, en caja blanca con borde de 2px #ca292c a todo el ancho de la columna. Secciones de marca en versión clara (fondo blanco).
- Fotos recortadas al espacio: hero de landing 4:5, tarjetas de modelo 4:3, zooms de accesorios 1:1, blog de la homepage 4:5.
- Texto del hero de la homepage alineado a la izquierda.
- Corregir errores de ortografía evidentes; respetar los cambios manuales que haga la clienta.
- Señalar riesgos de contenido (logos de terceros en fotos, origen del producto contradictorio, etc.).

## Pendientes conocidos
- Puntal B40: falta peso y origen.
- FormSubmit: confirmar una vez el correo de activación en gcomercial, ventas1, ventas2 y ventas3; luego cambiar en `site.js` los correos de vendedores por el alias aleatorio de FormSubmit. Solo gcomercial es visible en el sitio.
- Blog: `blog.html` (índice con filtro por tema) y un `blog-*.html` por artículo, generados desde el contenido del blog anterior. Faltan las fotos (espacios marcados con nombre de archivo sugerido) y confirmar origen/marca de colgantes y elevadores.
- Dominio propio: pendiente de configurar (archivo CNAME + DNS) cuando la clienta lo apruebe.
