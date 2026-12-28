# Puntalsa · Sitio web

Sitio estático de Puntalsa (Guatemala): homepage y landings de producto.
Es HTML, CSS y JavaScript puro: no necesita compilación ni dependencias.

## Páginas

| Archivo | Página |
|---|---|
| `index.html` | Homepage |
| `acerca-de.html` | Acerca de (quiénes somos, acompañamiento, valores, misión y visión) |
| `andamio-de-fachada.html` | Andamio de fachada certificado |
| `andamio-multidireccional.html` | Andamio multidireccional Layher |
| `andamio-colgante.html` | Andamio colgante eléctrico |
| `andamio-tradicional.html` | Andamio tradicional |
| `puntales-telescopicos.html` | Puntales telescópicos certificados |
| `encofrado-y-cimbra.html` | Encofrado y cimbra |

## Estructura

- `assets/img/` — fotos y logos optimizados.
- `assets/site.css` — estilos compartidos (menú, versión móvil).
- `assets/site.js` — menú de productos, menú móvil, modal del catálogo, formulario de cotización y blog.
- `_diseno/` — copia de respaldo de los artboards de Claude Design (`.dc.html` + `canvas.json`). No se publica como página.

## Cómo hacer cambios

- **Textos:** abre el `.html` de la página y cambia el texto directamente (GitHub permite editar desde el navegador con el ícono del lápiz).
- **Fotos:** sube la nueva imagen a `assets/img/` con el mismo nombre para reemplazarla, o con otro nombre y actualiza el `src` en la página.
- **WhatsApp:** el número está en `assets/site.js` (`WA`) y en los enlaces `wa.me` de cada página.

## Formularios

El sitio no tiene servidor, así que:
- **Solicitar cotización** abre WhatsApp con los datos del formulario ya escritos.
- **Catálogo PDF** pide nombre y correo y abre WhatsApp con la solicitud.

Para recibirlos por correo se puede conectar un servicio de formularios (Formspree, Getform, etc.).

## Publicación (GitHub Pages)

1. En el repositorio: **Settings → Pages**.
2. *Source*: **Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. Guarda. En uno o dos minutos el sitio queda en `https://<usuario>.github.io/<repositorio>/`.
4. Al cambiar de dominio, edita `BASE` en `_herramientas/seo.py` y ejecuta `python3 _herramientas/seo.py`.
5. Para usar un dominio propio (ej. `www.puntalsa.com`), escríbelo en **Custom domain** y configura el DNS como indica GitHub.
