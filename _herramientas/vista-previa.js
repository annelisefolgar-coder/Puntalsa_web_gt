// Vistas previas al compartir (WhatsApp, Facebook, LinkedIn): assets/img/og/<pagina>.jpg, 1200 x 630.
// Uso, desde la raíz del sitio: node _herramientas/vista-previa.js [pagina.html ...]   (requiere Playwright)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const raiz = path.resolve(__dirname, '..');
const b64 = f => fs.readFileSync(path.join(raiz, f)).toString('base64');
const FOTOS = { 'contacto.html': 'acerca-equipo.webp', 'preguntas-frecuentes.html': 'acerca-hero.webp' };
const TITULOS = { 'index.html': 'Sistemas constructivos en Guatemala', 'contacto.html': 'Hablemos de tu proyecto',
  'acerca-de.html': 'Más que una venta', 'blog.html': 'Blog: criterio técnico para obra' };
(async () => {
  const pedidas = process.argv.slice(2);
  const paginas = pedidas.length ? pedidas : fs.readdirSync(raiz).filter(f => f.endsWith('.html') && f !== '404.html');
  fs.mkdirSync(path.join(raiz, 'assets/img/og'), { recursive: true });
  const nav = await chromium.launch(), p = await nav.newPage({ viewport: { width: 1200, height: 630 } });
  for (const f of paginas) {
    const s = fs.readFileSync(path.join(raiz, f), 'utf8');
    const foto = 'assets/img/' + (FOTOS[f] || s.split('</header>')[1].match(/<img[^>]*src="assets\/img\/([^"]+)"/)[1]);
    const titulo = TITULOS[f] || s.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1].replace(/<[^>]+>/g, ' ').replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim();
    const largo = Math.max(...titulo.split(" ").map(x => x.length));
    const px = Math.min(titulo.length > 48 ? 46 : titulo.length > 30 ? 54 : 64, Math.floor(715 / largo));
    await p.setContent(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;900&display=block">
<style>*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;display:grid;grid-template-columns:640px 560px;background:#f4f4f2;font-family:Archivo,sans-serif;color:#111315;border-bottom:14px solid #ca292c}
div{padding:60px 50px 46px 60px;display:flex;flex-direction:column}img.l{width:270px}h1{margin:auto 0;font-size:${px}px;line-height:1;font-weight:900;letter-spacing:-.035em;text-transform:uppercase;text-wrap:balance}
p{font-size:23px;font-weight:600;color:#494949}img.f{width:560px;height:616px;object-fit:cover}</style>
<div><img class="l" src="data:image/png;base64,${b64('assets/img/logo-puntalsa.png')}"><h1>${titulo}</h1><p>Guatemala · +502 6644 6325</p></div><img class="f" src="data:image/webp;base64,${b64(foto)}">`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(raiz, 'assets/img/og', f.replace('.html', '.jpg')), type: 'jpeg', quality: 82 });
  }
  await nav.close();
  console.log(paginas.length + ' vistas previas');
})();
