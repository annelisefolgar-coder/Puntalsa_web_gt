# Puntalsa web · guía del proyecto

Sitio estático (HTML + CSS + JS, sin build) de Puntalsa, Guatemala: andamios, puntales, encofrado y equipo de obra.
Publicado con GitHub Pages desde `main` (raíz). Este repositorio es la fuente de verdad del sitio.

## Archivos
- Páginas: `index.html` y una landing por producto (`andamio-*.html`, `puntales-telescopicos.html`, `encofrado-y-cimbra.html`).
- `assets/site.css` y `assets/site.js`: menú de productos (lista `MENU` replicada en el HTML de cada página), menú móvil, modal del catálogo, formulario de cotización (abre WhatsApp, número 50266446325) y blog de la homepage.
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
- Encofrado y cimbra: faltan las 3 fotos (hero, vigas H20, encofrado modular), todas 4:5.
- Puntal B40: falta peso y origen.
- Formularios: hoy van por WhatsApp; opción de conectar un servicio de formularios para correo.
- Landings aún sin hacer: elevador de personal y carga, torre grúa, plataforma receptora, guarda cuerpos, tubos de descarga, EasyDeck (hoy enlazan a project.puntalsa.com).
- Dominio propio: pendiente de configurar (archivo CNAME + DNS) cuando la clienta lo apruebe.
