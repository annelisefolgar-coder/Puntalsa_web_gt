# Puntalsa web · guía del proyecto

Sitio estático (HTML + CSS + JS, sin build) de Puntalsa, Guatemala: andamios, puntales, encofrado y equipo de obra.
Publicado con GitHub Pages desde `main` (raíz). Este repositorio es la fuente de verdad del sitio.

## Archivos
- Páginas: `index.html` y una landing por producto (`andamio-*.html`, `puntales-telescopicos.html`, `encofrado-y-cimbra.html`, `sistema-easydeck.html`, `elevador-personal-y-carga.html`, `torre-grua.html`).
- `contacto.html`: formulario "Escríbenos" (cada cotización va por Web3Forms a un vendedor al azar: ventas1, ventas2 o ventas3, con llaves en `KEYS` de `site.js`, nunca con los correos visibles; quien prefiera WhatsApp usa el botón), correo de contacto gcomercial@puntalsa.com, canales, catálogo y mapa con el pin exacto (Google Maps `maps.app.goo.gl/tz1N9YJ3KxGXFpER9`, Waze `waze.com/ul/h9fxdtw9mg`, coordenadas 14.5386403,-90.4593254).
- `assets/site.css` y `assets/site.js`: menú de productos (lista `MENU` replicada en el HTML de cada página), menú móvil, catálogo PDF, formulario de cotización (abre WhatsApp, número 50266446325) y blog de la homepage.
- Catálogo: `assets/catalogo-puntalsa-2026.pdf` (versión comprimida del original de 36 MB). Se descarga tras pedir nombre y correo (modal en todas las páginas y formulario en Contacto); cada solicitud llega por Web3Forms a gcomercial@puntalsa.com.
- Fichas técnicas: `assets/fichas/ficha-*.pdf`, descarga directa sin formulario. Solo llevan "Descargar ficha técnica" los productos con PDF propio (tradicional estándar, reforzado, europeo y galvanizado; plataformas, gradas, niveladores y ruedas; colgante; puntales 01 a 03, que comparten una sola ficha y un solo botón). Los demás no mencionan ficha técnica hasta que la clienta la envíe.
- Al cambiar `site.css` o `site.js`, subir el `?v=` con que los enlazan todas las páginas (evita que el navegador use la versión vieja).
- Móvil (≤980 px): `site.js` arma la lista de productos del menú (`.m-prods`) a partir del menú de escritorio; no se edita aparte. Clases para el teléfono en el HTML: `m-stats` (franja de datos), `m-cards` (productos de la homepage) y `m-feats`. Las rejillas con número + texto (`64px 1fr`) o dato + valor (`minmax(0,1fr) auto`) no pasan a una columna.
- El encabezado es fijo: el contenedor usa `overflow-x: clip` (con `hidden` deja de fijarse).
- `assets/img/`: fotos y logos ya recortados y optimizados.
- SEO e IA: `python3 _herramientas/seo.py` regenera en todas las páginas el bloque `seo:inicio … seo:fin` (título, descripción, canonical, Open Graph, datos estructurados) y también `sitemap.xml`, `robots.txt`, `llms.txt`, `404.html` y las carpetas de redirección. Correrlo después de crear una página o cambiar un dato técnico, horario, teléfono o pregunta frecuente. Los títulos y datos se editan en el script, no en el HTML.
- `preguntas-frecuentes.html`: respuestas cortas con datos que ya están en el sitio; si cambia un dato en una landing, cambiarlo también aquí y en `PRODUCTOS` de `seo.py`.
- `assets/img/og/`: imagen de cada página al compartirla en WhatsApp y redes; se hace con `node _herramientas/vista-previa.js pagina.html`.
- Carpetas sin más que un `index.html` (`venta-de-puntales/`, `andamios/`, etc.): redirecciones desde las direcciones del sitio anterior de puntalsa.com. No borrarlas.
- `_diseno/`: respaldo de los artboards de Claude Design (`.dc.html` + `canvas.json`), solo referencia.

## Estilo y preferencias de la clienta
- Paleta: rojo #ca292c, negro #111315, grises #494949 / #d0d0cd / #e4e4e0 / #f4f4f2 / #eaeae7. Nada fuera de paleta (el rosa fue rechazado).
- Tipografías: Archivo (titulares/texto) e IBM Plex Mono (etiquetas pequeñas en mayúsculas).
- Textos en español, concisos y poco técnicos; el detalle técnico va en la ficha técnica descargable si existe; si no, se remite a un asesor.
- No repetir información entre secciones ni entre tarjetas: si un dato es común, va una sola vez.
- Logos de marcas aliadas (Layher, Villalta, SIRL) en sus colores originales, en caja blanca con borde de 2px #ca292c a todo el ancho de la columna. Secciones de marca en versión clara (fondo blanco).
- Fotos recortadas al espacio: hero de landing 4:5, tarjetas de modelo 4:3, zooms de accesorios 1:1, blog de la homepage 4:5.
- Texto del hero de la homepage alineado a la izquierda.
- Puntalsa solo vende equipo; no alquila (confirmado por la clienta).
- Datos de producto: la fuente son las fichas técnicas y el catálogo, nunca el blog. Si difieren entre sí, el sitio usa la ficha.
- Corregir errores de ortografía evidentes; respetar los cambios manuales que haga la clienta.
- Señalar riesgos de contenido (logos de terceros en fotos, origen del producto contradictorio, etc.).

## Pendientes conocidos
- Puntal B40: falta peso y origen.
- Web3Forms: faltan las 4 llaves (gcomercial, ventas1, ventas2, ventas3) en `KEYS` de `site.js`. FormSubmit se descartó: lento y con límite de envíos. Solo gcomercial es visible en el sitio.
- Blog: `blog.html` (índice con filtro por tema) y un `blog-*.html` por artículo, con `assets/blog.css`. Falta una foto real de un pescante para "¿Cómo es un andamio colgante?" (hoy usa `colg-02`). Los colgantes son marca Tenyor; los elevadores van sin marca ni origen.
- Dominio: la clienta eligió puntalsa.com (hoy tiene el sitio anterior en WordPress, en BanaHosting; lo administra su hermano). **Cuidado con el correo:** al 28/12/2026 el MX es `puntalsa.com` y `mail` es CNAME de `puntalsa.com`, servidor 216.246.47.183. Si se cambia el registro A sin más, se cae el correo @puntalsa.com. Orden: (1) `mail` como A a 216.246.47.183, MX a `mail.puntalsa.com`, enrutamiento de correo local y prueba de envío y recepción; (2) al menos 24 h después, dominio en Settings → Pages; (3) registros A de `@` a 185.199.108–111.153 y `www` CNAME a `annelisefolgar-coder.github.io`; (4) `BASE = "https://puntalsa.com/"` en `_herramientas/seo.py` y correrlo. No cambiar BASE antes. El hosting no se cancela: ahí vive el correo.
- Search Console puede avisar que a los productos les falta precio u oferta: es esperado, el sitio no publica precios. No inventar precios ni reseñas.
- Facebook correcto, confirmado por la clienta: `puntalsaguatemala` (no `puntalsagt`).
- Por confirmar: carga máxima del andamio de fachada (30 kN/m², dato del catálogo, muy por encima de los 6 kN/m² de la clase más alta de EN 12811): no se usa en `seo.py` hasta confirmarla.
