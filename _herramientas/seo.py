#!/usr/bin/env python3
"""SEO de Puntalsa. Regenera los metadatos de todas las páginas y los archivos para buscadores e IA.

    python3 _herramientas/seo.py

Para cambiar de dominio: editar BASE y volver a correrlo. No hace falta tocar nada más.
Escribe: el bloque <!-- seo:inicio --> … <!-- seo:fin --> de cada .html, sitemap.xml, robots.txt,
llms.txt, 404.html y las carpetas de redirección del sitio anterior (REDIRECCIONES).
Los textos de cada página están en PAGINAS. Las vistas previas para compartir (assets/img/og/)
se hacen con _herramientas/vista-previa.js.
"""
import html
import json
import pathlib
import re
import subprocess

# ───────────── Dirección pública del sitio (con / al final) ─────────────
BASE = "https://annelisefolgar-coder.github.io/Puntalsa_web_gt/"
# Al publicar en el dominio propio:  BASE = "https://puntalsa.com/"
# ─────────────────────────────────────────────────────────────────────────

RAIZ = pathlib.Path(__file__).resolve().parent.parent
TEL = "+50266446325"
CORREO = "gcomercial@puntalsa.com"
MAPA = "https://maps.app.goo.gl/tz1N9YJ3KxGXFpER9"
REDES = [
    "https://www.facebook.com/puntalsaguatemala",
    "https://www.instagram.com/puntalsa_guatemala/",
    "https://www.linkedin.com/company/puntalsa/",
]
RESUMEN = ("Puntalsa es una empresa guatemalteca que vende andamios, puntales, encofrado, elevadores, "
           "torres grúa y equipo de seguridad para obra. Asesora, calcula cantidades, entrega en todo "
           "Guatemala y capacita en el montaje.")

# archivo: título (hasta ~60 letras), descripción (hasta ~160)
PAGINAS = {
    "index.html": ("Andamios, puntales y encofrado en Guatemala | Puntalsa",
        "Venta de andamios, puntales, encofrado, elevadores y equipo de seguridad para obra en Guatemala. Asesoría, planos y entrega en todo el país. Cotiza en 24 h."),
    "acerca-de.html": ("Quiénes somos: sistemas constructivos en Guatemala | Puntalsa",
        "Empresa guatemalteca de sistemas constructivos. Te acompañamos con asesoría, planos, cálculo de cantidades, entrega, montaje, desmontaje y posventa."),
    "contacto.html": ("Contacto y cotizaciones | Puntalsa Guatemala",
        "Cotiza andamios, puntales y encofrado: WhatsApp y teléfono +502 6644 6325, gcomercial@puntalsa.com. Km 16.5 Carretera a El Salvador, Guatemala."),
    "preguntas-frecuentes.html": ("Preguntas frecuentes sobre andamios y puntales | Puntalsa",
        "Cuánto carga un puntal, qué andamio necesitas, en cuánto tiempo entregamos y cómo cotizar. Respuestas directas de Puntalsa, Guatemala."),
    "blog.html": ("Blog de andamios, puntales y seguridad en obra | Puntalsa",
        "Guías y consejos de Puntalsa sobre andamios, puntales, encofrado, elevación y seguridad en obra en Guatemala."),
    "andamio-de-fachada.html": ("Andamio de fachada certificado en Guatemala | Puntalsa",
        "Andamio de fachada certificado EN 12810, fabricado en Italia por Villalta. Pasillos amplios, barandales y rodapiés. Venta y asesoría en Guatemala."),
    "andamio-multidireccional.html": ("Andamio multidireccional Layher en Guatemala | Puntalsa",
        "Andamio multidireccional Layher, fabricado en Alemania, para geometrías complejas y proyectos exigentes. Planos, capacitación y venta en Guatemala."),
    "andamio-colgante.html": ("Andamio colgante eléctrico en Guatemala | Puntalsa",
        "Andamio colgante eléctrico de 6 m y 630 kg para trabajar hasta 100 m de altura. Paro de emergencia, anticaída y capacitación. Venta en Guatemala."),
    "andamio-tradicional.html": ("Andamios estándar, reforzados y galvanizados | Puntalsa",
        "Andamio tradicional de marcos y crucetas fabricado en Portugal: estándar, reforzado, europeo y galvanizado, con sus accesorios. Venta en Guatemala."),
    "puntales-telescopicos.html": ("Puntales telescópicos certificados en Guatemala | Puntalsa",
        "Puntales telescópicos de 1.80 a 4.00 m fabricados bajo norma europea. Hasta 1,800 kg, y 3,060 kg en el modelo B40. Venta y entrega en Guatemala."),
    "encofrado-y-cimbra.html": ("Encofrado, cimbra y vigas H20 en Guatemala | Puntalsa",
        "Encofrado modular para muros, losas y columnas, y vigas de madera H20 con certificación EN 13377. Venta, asesoría y entrega en Guatemala."),
    "sistema-easydeck.html": ("EasyDeck: encofrado de losas en aluminio | Puntalsa",
        "Encofrado de losas con paneles de aluminio que se arman a mano, sin grúa, y se recuperan pocos días después del colado. Disponible en Guatemala."),
    "elevador-personal-y-carga.html": ("Elevador de personal y carga para obra | Puntalsa Guatemala",
        "Elevador de personal y carga para edificios en construcción: hasta 2,000 kg por viaje y 50 m por minuto, cabina sencilla o doble. Venta en Guatemala."),
    "torre-grua.html": ("Torre grúa para construcción en Guatemala | Puntalsa",
        "Torre grúa de hasta 6 toneladas, con pluma de 30 a 60 m y hasta 198 m de altura anclada al edificio. Asesoría y venta en Guatemala."),
    "plataforma-receptora.html": ("Plataforma receptora de materiales | Puntalsa Guatemala",
        "Plataforma receptora para recibir materiales en cada nivel del edificio: carga hasta 1,500 kg y se fija con puntales. Venta en Guatemala."),
    "guardacuerpos.html": ("Guardacuerpos y barandas de seguridad | Puntalsa Guatemala",
        "Barandas guardacuerpos para bordes y huecos de obra: previenen caídas en balcones, terrazas, escaleras y pasillos. Venta en Guatemala."),
    "tubos-de-descarga.html": ("Tubos de descarga de escombros en Guatemala | Puntalsa",
        "Tubos de descarga que bajan el escombro desde cualquier nivel al contenedor, con menos polvo y sin riesgo. Módulos encajables. Venta en Guatemala."),
}

# archivo: nombre, categoría, marca, {dato: valor}. Fuente: fichas técnicas y catálogo, nunca el blog. Si difieren, manda la ficha.
PRODUCTOS = {
    "andamio-de-fachada.html": ("Andamio de fachada certificado", "Andamios", "Villalta",
        {"Certificación": "EN 12810", "Material": "Acero S235JR", "Marco": "2.00 m de alto × 1.05 m de profundidad", "Paso entre marcos": "1.80 m", "Fabricado en": "Italia"}),
    "andamio-multidireccional.html": ("Andamio multidireccional Layher", "Andamios", "Layher",
        {"Certificación europea": "UNE-EN 12810-1", "Aprobación técnica alemana": "Z-8.22-64", "Fabricado en": "Alemania"}),
    "andamio-colgante.html": ("Andamio colgante eléctrico", "Andamios", "Tenyor",
        {"Capacidad de carga": "630 kg", "Largo total": "6 m", "Altura máxima de trabajo": "100 m", "Motores": "2 × 1.5 kW", "Voltaje": "220 V, 60 Hz", "Plataforma": "Aluminio, módulos de 3 m, 2 m y 1 m"}),
    "andamio-tradicional.html": ("Andamio tradicional", "Andamios", "SIRL",
        {"Modelos": "Estándar, reforzado, europeo y galvanizado", "Medidas del estándar": "1.50 × 1.50 × 1.50 m", "Medidas del europeo": "2.00 × 2.15 × 1.00 m", "Carga recomendada": "454 kg (1,000 lbs)", "Altura máxima recomendada": "10 m (5 secciones), siempre fijado a una estructura", "Normas": "UNE-EN 12810 y UNE-EN 12811", "Fabricado en": "Portugal"}),
    "puntales-telescopicos.html": ("Puntales telescópicos certificados", "Apuntalamiento", None,
        {"Modelo 01": "1.80 a 3.20 m; 1,800 kg a altura mínima y 870 kg a altura máxima", "Modelo 02": "2.00 a 3.60 m; 1,800 kg a altura mínima y 801 kg a altura máxima", "Modelo 03": "2.20 a 4.00 m; 1,800 kg a altura mínima y 758 kg a altura máxima", "Modelo B40 galvanizado": "2.30 a 4.00 m; 3,060 kg a altura mínima y 1,020 kg a altura máxima; DIN EN 1065 clase B"}),
    "encofrado-y-cimbra.html": ("Encofrado modular y vigas H20", "Encofrado", None,
        {"Vigas H20": "Madera, EN 13377, 4.5 kg/m, longitudes de 1.95 a 5.90 m", "Encofrado modular": "Hasta 50 kN/m², 30 kg/m²", "Uso": "Muros, losas y columnas"}),
    "sistema-easydeck.html": ("Sistema EasyDeck", "Encofrado", "Villalta",
        {"Paneles": "Aluminio con cara de plywood", "Espesor de losa": "Hasta 30 cm"}),
    "elevador-personal-y-carga.html": ("Elevador de personal y carga", "Elevación y carga", None,
        {"Capacidad": "Hasta 2,000 kg por viaje", "Velocidad de subida": "50 m por minuto", "Cabina": "Sencilla o doble", "Voltaje": "480 V, 60 Hz, trifásico"}),
    "torre-grua.html": ("Torre grúa", "Elevación y carga", None,
        {"Capacidad máxima": "6 toneladas", "Carga en punta": "1.35 t con la pluma de 60 m", "Largo de pluma": "De 30 a 60 m", "Altura bajo gancho": "45 m autoestable; hasta 198 m anclada al edificio"}),
    "plataforma-receptora.html": ("Plataforma receptora de materiales", "Elevación y carga", None,
        {"Capacidad de carga": "1,500 kg", "Ancho": "2.00 m", "Baranda": "1.10 m", "Fabricada en": "Europa"}),
    "guardacuerpos.html": ("Guardacuerpos, sistema de seguridad perimetral", "Seguridad en obra", "SIRL",
        {"Uso": "Balcones, terrazas, escaleras, pasillos elevados y áreas técnicas"}),
    "tubos-de-descarga.html": ("Sistema de tubos de descarga de escombros", "Seguridad en obra", None,
        {"Material": "Polipropileno de 4 mm con protección UV", "Tubo": "1.12 m de alto, 7.40 kg", "Boca de carga": "1.07 m de alto, entrada de 620 × 800 mm", "Carga por soporte": "Hasta 160 kg", "Tubos entre soportes": "Hasta 10"}),
}

# dirección en el sitio anterior (puntalsa.com, WordPress) -> página nueva
REDIRECCIONES = {
    "acerca-de-nosotros": "acerca-de.html",
    "andamios": "andamio-tradicional.html",
    "blog": "blog.html",
    "blog/page/2": "blog.html",
    "category/uncategorized": "blog.html",
    "como-es-un-andamio-colgante": "blog-andamio-colgante.html",
    "construccion-con-puntales": "blog-construccion-con-puntales.html",
    "contacto": "contacto.html",
    "cotizaciones": "contacto.html",
    "elevacion-de-carga-y-personal": "elevador-personal-y-carga.html",
    "elevador-de-carga-y-personal-en-construccion": "blog-elevacion-de-carga.html",
    "elevadores-de-carga": "elevador-personal-y-carga.html",
    "encofrado": "encofrado-y-cimbra.html",
    "errores-comunes-al-montar-andamios-y-como-evitarlos": "blog-errores-al-montar-andamios.html",
    "formulario-completado": "contacto.html",
    "guia-de-andamios": "blog-guia-de-andamios.html",
    "info-andamios-colgantes": "andamio-colgante.html",
    "la-seguridad-en-la-construccion": "blog-seguridad-en-la-construccion.html",
    "nuestras-soluciones-de-encofrado": "blog-soluciones-de-encofrado.html",
    "productos": "index.html#productos",
    "productos-con-certificacion-en-la-construccion": "blog-productos-certificados.html",
    "productos-de-seguridad-en-construccion": "guardacuerpos.html",
    "puntales-telescopicos": "blog-puntales-telescopicos.html",
    "que-es-un-modulo-de-andamios": "blog-modulo-de-andamios.html",
    "que-es-un-modulo-de-andamios-2": "blog-modulo-de-andamios.html",
    "seguridad-en-la-construccion": "blog-seguridad-en-la-construccion.html",
    "todo-lo-que-debes-saber-sobre-los-andamios-colgantes-electricos": "blog-andamios-colgantes-electricos.html",
    "torre-grua": "torre-grua.html",
    "uso-seguro-de-escaleras-y-andamios-en-la-construccion": "blog-escaleras-y-andamios.html",
    "venta-de-puntales": "puntales-telescopicos.html",
}


def url(archivo):
    return BASE + ("" if archivo == "index.html" else archivo)


def texto(fragmento):
    """HTML -> texto plano."""
    t = re.sub(r"<[^>]+>", " ", fragmento)
    t = html.unescape(t).replace("\u00ad", "")
    return re.sub(r"\s+([,.;:?])", r"\1", " ".join(t.split()))


def negocio():
    return {
        "@type": "LocalBusiness", "@id": BASE + "#puntalsa", "name": "Puntalsa",
        "description": RESUMEN, "url": BASE, "telephone": TEL, "email": CORREO,
        "logo": BASE + "assets/img/logo-puntalsa.png",
        "image": BASE + "assets/img/og/index.jpg",
        "address": {"@type": "PostalAddress", "streetAddress": "Arrazola I, Lote 42, Km 16.5 Carretera a El Salvador",
                    "addressRegion": "Guatemala", "addressCountry": "GT"},
        "geo": {"@type": "GeoCoordinates", "latitude": 14.5386403, "longitude": -90.4593254},
        "hasMap": MAPA,
        "openingHoursSpecification": [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday"], "opens": "08:00", "closes": "17:00"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": "Friday", "opens": "08:00", "closes": "16:00"}],
        "areaServed": {"@type": "Country", "name": "Guatemala"},
        "contactPoint": {"@type": "ContactPoint", "contactType": "sales", "telephone": TEL, "email": CORREO,
                         "areaServed": "GT", "availableLanguage": "es"},
        "knowsAbout": [p[0] for p in PRODUCTOS.values()],
        "sameAs": REDES,
    }


def datos(archivo, titulo, desc, src):
    """Datos estructurados (schema.org) de una página."""
    u, img = url(archivo), BASE + "assets/img/og/" + archivo.replace(".html", ".jpg")
    org = {"@type": "Organization", "@id": BASE + "#puntalsa", "name": "Puntalsa", "url": BASE,
           "logo": BASE + "assets/img/logo-puntalsa.png"}
    completo = archivo in ("index.html", "acerca-de.html", "contacto.html")
    tipo = {"acerca-de.html": "AboutPage", "contacto.html": "ContactPage", "blog.html": "CollectionPage",
            "preguntas-frecuentes.html": "FAQPage"}.get(archivo, "WebPage")
    pagina = {"@type": tipo, "@id": u + "#pagina", "url": u, "name": titulo, "description": desc,
              "inLanguage": "es-GT", "isPartOf": {"@id": BASE + "#sitio"}, "primaryImageOfPage": img}
    grafo = [negocio() if completo else org, pagina]
    if completo:
        pagina["about"] = {"@id": BASE + "#puntalsa"}
    if archivo == "index.html":
        grafo.append({"@type": "WebSite", "@id": BASE + "#sitio", "url": BASE, "name": "Puntalsa",
                      "inLanguage": "es-GT", "publisher": {"@id": BASE + "#puntalsa"}})
    if archivo in PRODUCTOS:
        nombre, categoria, marca, specs = PRODUCTOS[archivo]
        fotos = [f for f in re.findall(r'<img[^>]*src="(assets/img/[^"]+)"', src) if "logo-" not in f and "-color" not in f][:3]
        p = {"@type": "Product", "@id": u + "#producto", "name": nombre, "description": desc, "category": categoria,
             "url": u, "image": [BASE + f for f in fotos]}
        if marca:
            p["brand"] = {"@type": "Brand", "name": marca}
        p["additionalProperty"] = [{"@type": "PropertyValue", "name": k, "value": v} for k, v in specs.items()]
        grafo.append(p)
        pagina["mainEntity"] = {"@id": u + "#producto"}
    if archivo.startswith("blog-"):
        d, m, a = re.search(r'bl-meta"><span>(\d\d)/(\d\d)/(\d{4})', src).groups()
        fecha = f"{a}-{m}-{d}"
        grafo.append({"@type": "BlogPosting", "headline": titulo.split(" | ")[0], "description": desc, "image": img,
                      "datePublished": fecha, "inLanguage": "es-GT", "mainEntityOfPage": {"@id": u + "#pagina"},
                      "author": {"@id": BASE + "#puntalsa"}, "publisher": {"@id": BASE + "#puntalsa"}})
    if archivo == "preguntas-frecuentes.html":
        pagina["mainEntity"] = [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": r}}
                                for q, r in preguntas(src)]
    if archivo != "index.html":
        ruta = [("Inicio", BASE)]
        if archivo.startswith("blog-"):
            ruta.append(("Blog", url("blog.html")))
        ruta.append((PRODUCTOS[archivo][0] if archivo in PRODUCTOS else titulo.split(" | ")[0], u))
        grafo.append({"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": i, "name": n, "item": x} for i, (n, x) in enumerate(ruta, 1)]})
    return {"@context": "https://schema.org", "@graph": grafo}


def preguntas(src):
    """Pares pregunta/respuesta de preguntas-frecuentes.html (h3 + lo que sigue)."""
    return [(texto(q), texto(r)) for q, r in re.findall(r'<div class="faq"><h3[^>]*>(.*?)</h3>(.*?)</div>', src, re.S)]


def bloque(archivo, titulo, desc, src):
    e = html.escape
    img = BASE + "assets/img/og/" + archivo.replace(".html", ".jpg")
    tipo = "article" if archivo.startswith("blog-") else "website"
    ld = json.dumps(datos(archivo, titulo, desc, src), ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return "\n".join([
        "<!-- seo:inicio · generado por _herramientas/seo.py, no editar aquí -->",
        f"<title>{e(titulo, False)}</title>",
        f'<meta name="description" content="{e(desc)}">',
        '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">',
        f'<link rel="canonical" href="{url(archivo)}">',
        f'<meta property="og:type" content="{tipo}">',
        '<meta property="og:site_name" content="Puntalsa">',
        '<meta property="og:locale" content="es_GT">',
        f'<meta property="og:title" content="{e(titulo)}">',
        f'<meta property="og:description" content="{e(desc)}">',
        f'<meta property="og:url" content="{url(archivo)}">',
        f'<meta property="og:image" content="{img}">',
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        '<meta name="twitter:card" content="summary_large_image">',
        f'<script type="application/ld+json">{ld}</script>',
        '<link rel="preconnect" href="https://fonts.googleapis.com">',
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
        "<!-- seo:fin -->"])


def blogs():
    """Los artículos toman título y descripción de su propio h1 y bajada."""
    r = {}
    for f in sorted(RAIZ.glob("blog-*.html")):
        s = f.read_text("utf-8")
        t = texto(re.search(r"<h1[^>]*>(.*?)</h1>", s, re.S)[1])
        d = texto(re.search(r'<p class="bl-lead">(.*?)</p>', s, re.S)[1])
        r[f.name] = (t + " | Puntalsa", d)
    return r


def fecha_cambio(archivo):
    sucio = subprocess.run(["git", "status", "--porcelain", archivo], cwd=RAIZ, capture_output=True, text=True).stdout
    f = "" if sucio else subprocess.run(["git", "log", "-1", "--format=%cs", "--", archivo], cwd=RAIZ, capture_output=True, text=True).stdout.strip()
    return f or __import__("datetime").date.today().isoformat()


def llms(paginas):
    s = [f"# Puntalsa\n\n> {RESUMEN}\n",
         "- Teléfono y WhatsApp: +502 6644 6325", f"- Correo: {CORREO}",
         "- Dirección: Arrazola I, Lote 42, Km 16.5 Carretera a El Salvador, Guatemala",
         "- Horario: lunes a jueves de 8:00 a 17:00; viernes de 8:00 a 16:00",
         "- Cobertura: los 22 departamentos de Guatemala. Entrega en 24 a 48 h en el área metropolitana y en 2 a 3 días en el interior (aplican restricciones)",
         "- Solo venta de equipo; no ofrece alquiler",
         "- Cotización en menos de 24 h", "\n## Productos\n"]
    for a, (n, _, marca, specs) in PRODUCTOS.items():
        s.append(f"- [{n}]({url(a)}): " + "; ".join(([f"marca {marca}"] if marca else []) + [f"{k}: {v}" for k, v in specs.items()]))
    s.append("\n## Empresa\n")
    s += [f"- [{paginas[a][0].split(' | ')[0]}]({url(a)}): {paginas[a][1]}" for a in ("acerca-de.html", "contacto.html", "preguntas-frecuentes.html")]
    s.append("\n## Guías\n")
    s += [f"- [{t.split(' | ')[0]}]({url(a)}): {d}" for a, (t, d) in paginas.items() if a.startswith("blog-")]
    return "\n".join(s) + "\n"


def main():
    paginas = {**PAGINAS, **blogs()}
    sobran = {f.name for f in RAIZ.glob("*.html")} - set(paginas) - {"404.html"}
    assert not sobran, f"Falta agregar a PAGINAS: {sobran}"
    for a, (t, d) in paginas.items():
        f = RAIZ / a
        s = f.read_text("utf-8")
        patron = (r"<!-- seo:inicio.*?seo:fin -->" if "<!-- seo:inicio" in s
                  else r'<title>.*?</title>(\s*<meta name="description"[^>]*>)?')
        nuevo, n = re.subn(patron, lambda _: bloque(a, t, d, s), s, count=1, flags=re.S)
        assert n == 1, a
        if nuevo != s:
            f.write_text(nuevo, "utf-8")

    (RAIZ / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "".join(f"  <url><loc>{url(a)}</loc><lastmod>{fecha_cambio(a)}</lastmod></url>\n" for a in paginas)
        + "</urlset>\n", "utf-8")
    (RAIZ / "robots.txt").write_text(
        "# Buscadores y asistentes de IA (ChatGPT, Claude, Gemini, Perplexity, Copilot) son bienvenidos.\n"
        f"User-agent: *\nDisallow: /_diseno/\nDisallow: /_herramientas/\n\nSitemap: {BASE}sitemap.xml\n", "utf-8")
    (RAIZ / "llms.txt").write_text(llms(paginas), "utf-8")
    (RAIZ / "404.html").write_text(NO_ENCONTRADA.replace("{BASE}", BASE), "utf-8")

    for vieja, nueva in REDIRECCIONES.items():
        rel = "../" * (vieja.count("/") + 1) + nueva
        abs_ = url(nueva) if "#" not in nueva else BASE
        d = RAIZ / vieja
        d.mkdir(parents=True, exist_ok=True)
        (d / "index.html").write_text(
            '<!doctype html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n<title>Puntalsa</title>\n'
            f'<meta http-equiv="refresh" content="0; url={rel}">\n<link rel="canonical" href="{abs_}">\n</head>\n'
            f'<body><p>Esta página cambió de dirección: <a href="{rel}">continuar</a>.</p></body>\n</html>\n', "utf-8")
    print(f"{len(paginas)} páginas y {len(REDIRECCIONES)} redirecciones · {BASE}")


NO_ENCONTRADA = """<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Página no encontrada | Puntalsa</title>
<meta name="robots" content="noindex">
<link rel="icon" href="{BASE}assets/img/favicon.png">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;700;900&amp;display=swap">
<style>
body{margin:0;min-height:100vh;display:flex;align-items:center;background:#f4f4f2;color:#111315;font-family:'Archivo','Helvetica Neue',Helvetica,sans-serif}
main{max-width:720px;margin:0 auto;padding:40px 20px}
img{height:48px;width:auto}
h1{margin:40px 0 20px;font-size:clamp(38px,7vw,72px);line-height:.95;font-weight:900;letter-spacing:-.04em;text-transform:uppercase}
p{font-size:17px;line-height:1.6;color:#494949}
.b{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
a{color:#111315}
.b a{padding:17px 26px;font-size:14px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;border:1px solid #111315}
.b a:first-child{background:#ca292c;border-color:#ca292c;color:#fff}
</style>
</head>
<body>
<main>
<a href="{BASE}"><img src="{BASE}assets/img/logo-puntalsa.png" alt="Puntalsa"></a>
<h1>No encontramos esta página</h1>
<p>Puede que haya cambiado de dirección. Desde aquí puedes ver todos los productos o escribirnos.</p>
<div class="b"><a href="{BASE}#productos">Ver productos</a><a href="{BASE}contacto.html">Contacto</a><a href="{BASE}blog.html">Blog</a></div>
</main>
</body>
</html>
"""

if __name__ == "__main__":
    main()
