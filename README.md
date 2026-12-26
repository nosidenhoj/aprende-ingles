# Aprende inglés
App web móvil para hispanohablantes: 4 niveles, 20 unidades, 60 lecciones, frases del día, speaking, repaso, avatares y tienda.

**Abrir e instalar:** https://nosidenhoj.github.io/aprende-ingles/

- `src/courses/`: el contenido. `en.js` (básico, intermedio y experto), `en-negocios.js` y `en-frases.js` (frases diarias).
- `pwa/sw.js`: uso sin internet y aviso diario.
- `src/app.js`: lecciones y pantallas. `src/voice.js`: voz y micrófono. `src/art.js`: avatares, tienda y fondos.
- `npm run build` genera `dist/` y copia la versión instalable a la raíz, que es lo que publica GitHub Pages. Edita solo `src/`, no las copias de la raíz.
- `npm test` prueba la app (requiere Playwright y haber hecho el build).

Las fuentes Figtree y Gabarito se distribuyen con licencia SIL Open Font License 1.1.
