/* node build.mjs [url-en-línea]  ->  dist/online (Claude), dist/web (instalable, sin conexión) y dist/aprende-ingles.html (un solo archivo) */
import fs from 'node:fs'; import crypto from 'node:crypto';
const url = process.argv[2] || '', S = 'src/', rd = f => fs.readFileSync(S + f, 'utf8'), JS = ['courses/en.js', 'art.js', 'voice.js', 'app.js'], FT = ['figtree', 'gabarito'];
const app = rd('app.js').replace('__ONLINE__', () => url), src = f => f === 'app.js' ? app : rd(f);
fs.rmSync('dist', { recursive: true, force: true });
let css = rd('style.css'); for (const f of FT) css = css.replace(`fonts/${f}.woff2`, () => 'data:font/woff2;base64,' + fs.readFileSync(`${S}fonts/${f}.woff2`).toString('base64'));
let one = rd('index.html').replace('<!--pwa-->\n', '').replace('<link rel="stylesheet" href="style.css">', () => `<style>${css}</style>`);
for (const f of JS) one = one.replace(`<script src="${f}"></script>`, () => `<script>${src(f)}</script>`);
fs.mkdirSync('dist', { recursive: true }); fs.writeFileSync('dist/aprende-ingles.html', one);
for (const d of ['online', 'web']) { fs.cpSync('src', 'dist/' + d, { recursive: true }); fs.writeFileSync(`dist/${d}/app.js`, app); }
fs.writeFileSync('dist/online/index.html', rd('index.html').replace('<!--pwa-->\n', '')); fs.writeFileSync('dist/online/aprende-ingles.html', one);
const W = 'dist/web/', icon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#1b45c9"/><rect x="126" y="112" width="260" height="256" rx="42" fill="#d4271e"/><rect x="154" y="142" width="204" height="66" rx="12" fill="#dff1ff"/><rect x="154" y="238" width="204" height="66" rx="12" fill="#dff1ff"/><circle cx="190" cy="372" r="32" fill="#17181d"/><circle cx="322" cy="372" r="32" fill="#17181d"/></svg>';
fs.writeFileSync(W + 'icon.svg', icon);
if (fs.existsSync('icons')) fs.cpSync('icons', W, { recursive: true });
fs.writeFileSync(W + 'manifest.webmanifest', JSON.stringify({ name: 'Aprende inglés', short_name: 'Inglés', lang: 'es', start_url: './', scope: './', display: 'standalone', orientation: 'portrait', background_color: '#1b45c9', theme_color: '#1b45c9', icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }, { src: 'icon.svg', sizes: 'any', type: 'image/svg+xml' }] }, null, 1));
fs.writeFileSync(W + 'index.html', rd('index.html').replace('<!--pwa-->', '<meta name="theme-color" content="#1b45c9"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon.svg"><link rel="apple-touch-icon" href="icon-192.png">').replace('</body>', '<script>if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{})</script>\n</body>'));
const files = ['./', 'style.css', ...JS, ...FT.map(f => `fonts/${f}.woff2`), 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png'];
const v = crypto.createHash('sha1').update(one).digest('hex').slice(0, 10);
fs.writeFileSync(W + 'sw.js', `const V='ingles-${v}',F=${JSON.stringify(files)};
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ingles-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});\n`);
console.log('ok', v, (one.length / 1024 | 0) + ' KB');
/* GitHub Pages sirve la raíz del repositorio: se copia allí la versión instalable. */
fs.cpSync('dist/web', '.', { recursive: true }); fs.writeFileSync('.nojekyll', '');
