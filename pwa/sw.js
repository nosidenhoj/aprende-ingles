/* Guarda la app para usarla sin internet y muestra el aviso diario con las frases. build.mjs rellena V y F. */
const V = 'ingles-__V__', F = __F__, D = 'datos-ingles';
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('ingles-') && x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => { if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
async function aviso() {
  const c = await caches.open(D), r = await c.match('frases.json'); if (!r) return;
  const { sets, days, name } = await r.json(), n = new Date(), k = n.toDateString(), last = await c.match('ultimo');
  if (!days.includes(n.getDay()) || n.getHours() < 7 || n.getHours() > 21 || (last && await last.text() === k)) return;
  const f = sets[Math.floor(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) / 864e5) % sets.length];
  await registration.showNotification('Tus frases de hoy: ' + name, { body: `${f[0]}\n${f[2]}\n${f[4]}`, icon: 'icon-192.png', tag: 'frases', lang: 'en' });
  await c.put('ultimo', new Response(k));
}
addEventListener('periodicsync', e => { if (e.tag === 'frases') e.waitUntil(aviso()); });
addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.matchAll({ type: 'window' }).then(w => { const u = new URL('./#hoy', registration.scope).href; return w[0] ? w[0].navigate(u).then(x => x && x.focus()) : clients.openWindow(u); })); });
