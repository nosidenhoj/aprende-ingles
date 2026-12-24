/* Fondos y avatares, dibujados en SVG. */
(() => {
const S = (b) => `<svg viewBox="0 0 800 460" preserveAspectRatio="xMidYMax slice"><g fill="currentColor">${b}</g></svg>`;
const star = (n, h) => Array.from({ length: n }, (_, i) => `<circle cx="${(i * 197) % 800}" cy="${(i * 83) % h}" r="${1.5 + i % 3}" opacity=".5"/>`).join('');
const win = (x, y, c, r) => { let o = ''; for (let i = 0; i < c; i++) for (let j = 0; j < r; j++) if ((i * 3 + j * 5) % 4) o += `<rect x="${x + i * 16}" y="${y + j * 22}" width="7" height="11" opacity=".16"/>`; return o; };
window.SCENES = {
  ciudad: ['Ciudad', S(`<circle cx="610" cy="110" r="46" opacity=".14"/><g opacity=".07"><path d="M0 300h70v-60h60v90h50V210h70v110h60v-80h80v90h70V190h50v130h70v-90h90v70h60v-50h70v210H0z"/></g>
    <g opacity=".1"><path d="M150 460V190l8-8v-46l22-52 22 52v46l8 8v270z"/><path d="M330 460v-90h40v-50h44v-34h40v34h40v140zM560 460V330q46-70 92 0v130zM0 460v-90h110v90zM690 460V340h110v120z"/></g>
    <circle cx="180" cy="160" r="15" opacity=".28"/>${win(12, 384, 6, 3)}${win(340, 384, 9, 3)}${win(704, 354, 6, 4)}<path d="M0 436q400-24 800 0v24H0z" opacity=".12"/>`)],
  mar: ['Mar', S(`<circle cx="200" cy="150" r="54" opacity=".16"/><path d="M430 300l96-170v170zM536 300V160l62 140zM400 312h220l-34 44H440z" opacity=".2"/>
    <path d="M0 330q50-24 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0v130H0z" opacity=".08"/><path d="M0 370q60-26 120 0t120 0 120 0 120 0 120 0 120 0 120 0v90H0z" opacity=".1"/><path d="M0 412q50-20 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0v48H0z" opacity=".12"/>`)],
  montana: ['Montañas', S(`<circle cx="560" cy="110" r="44" opacity=".18"/><path d="M0 330q110-190 210-90 60-130 160-20 120-150 220 20 90-90 210 60v160H0z" opacity=".08"/><path d="M0 390q150-130 290-30 160-120 300 10 110-70 210 0v90H0z" opacity=".1"/>
    <path d="M0 430q200-60 420-14t380-10v54H0z" opacity=".12"/>${[60, 130, 640, 700, 760].map((x, i) => `<path d="M${x} ${410 - i % 2 * 14}l20-64 20 64zM${x + 17} 408h6v24h-6z" opacity=".16"/>`).join('')}`)],
  espacio: ['Espacio', S(`${star(46, 420)}<circle cx="600" cy="250" r="86" opacity=".13"/><ellipse cx="600" cy="250" rx="150" ry="26" fill="none" stroke="currentColor" stroke-width="9" opacity=".2" transform="rotate(-16 600 250)"/><circle cx="190" cy="340" r="42" opacity=".12"/><circle cx="176" cy="330" r="9" opacity=".14"/><path d="M0 440q400-70 800 0v20H0z" opacity=".12"/>`)],
  liso: ['Liso', S('')]
};
/* g: m/f, k: niño o niña, w: lo que lleva puesto cuando hace de compañero */
const L = [
  ['leo', 'Leo', 'm', 'corto', '#e8b48c', '#3b2314', '#2f6fd0', '#cfe3ff', { reloj: 'r2' }], ['omar', 'Omar', 'm', 'rapado', '#7a4a2e', '#17110d', '#f0a51d', '#ffe6b0', { chaqueta: 'j3' }, 1],
  ['kenji', 'Kenji', 'm', 'punta', '#f0c8a0', '#16161a', '#1c8a6b', '#c9f0df', { gafas: 'g2' }], ['martin', 'Martín', 'm', 'rizo', '#c98d62', '#2a1a12', '#c23b3b', '#ffd6cc', { zapatos: 'z3' }], ['samuel', 'Samuel', 'm', 'lado', '#f2cdb0', '#a9a9ad', '#4a4f7a', '#dcdcf2', { chaqueta: 'j5', pantalon: 'p4' }, 1],
  ['nina', 'Nina', 'f', 'largo', '#f0c4a0', '#7a3b1c', '#c23b7a', '#ffd3e6', { reloj: 'r1' }], ['aisha', 'Aisha', 'f', 'afro', '#6d4029', '#1d1310', '#e88a1a', '#ffe2b8', { aretes: 'a1' }],
  ['valeria', 'Valeria', 'f', 'trenza', '#d19a70', '#241610', '#0f7f8c', '#c4eef2', { chaqueta: 'j1' }], ['mei', 'Mei', 'f', 'bob', '#f3cfae', '#17171c', '#d0453c', '#ffdcd6', { gafas: 'g1' }], ['rosa', 'Rosa', 'f', 'mono', '#e0ae88', '#b4b2b6', '#6b4fa0', '#e5daf7', { aretes: 'a2' }],
  ['tomi', 'Tomi', 'm', 'fleco', '#edbd95', '#8a4a20', '#e0532f', '#ffe08a', {}, 0, 1], ['beni', 'Beni', 'm', 'rizo', '#80502f', '#1a120e', '#2a8bd6', '#c8f0c4', { gorro: 'h1' }, 0, 1],
  ['luna', 'Luna', 'f', 'coletas', '#e2ab80', '#3a2116', '#e85d92', '#d2ecff', {}, 0, 1], ['sami', 'Sami', 'f', 'largo', '#f4d0b2', '#c98a35', '#3aa36a', '#ffd9e6', { gafas: 'g4' }, 0, 1]
];
window.AVATARS = L.map(([id, name, g, hair, skin, hc, shirt, bg, w, barba, k]) => ({ id, name, g, hair, skin, hc, shirt, bg, w, barba: !!barba, k: !!k, pant: '#3d4f7c' }));
/* Tienda: categoría -> [id, nombre, precio en puntos] */
window.SHOP = {
  gafas: ['Gafas', [['g1', 'Redondas', 150], ['g2', 'De pasta', 200], ['g3', 'De sol', 300], ['g4', 'Corazones', 400], ['g5', 'Visor futurista', 700]]],
  gorro: ['Gorros', [['h1', 'Gorra', 150], ['h2', 'De lana', 200], ['h3', 'Boina', 300], ['h4', 'Vueltiao', 500], ['h5', 'Corona', 1200]]],
  chaqueta: ['Chaquetas', [['j1', 'De jean', 300], ['j2', 'Impermeable', 350], ['j3', 'Bómber', 450], ['j4', 'De cuero', 600], ['j5', 'Blazer', 800]]],
  pantalon: ['Pantalones', [['p1', 'Cortos', 200], ['p2', 'Deportivo', 250], ['p3', 'Cargo', 350], ['p4', 'De vestir', 450], ['p5', 'De cuadros', 550]]],
  reloj: ['Relojes', [['r1', 'Digital', 200], ['r2', 'De cuero', 300], ['r3', 'Deportivo', 350], ['r4', 'Inteligente', 600], ['r5', 'Dorado', 1000]]],
  aretes: ['Aretes', [['a1', 'Aros', 150], ['a2', 'Perlas', 200], ['a3', 'Gotas', 250], ['a4', 'Estrellas', 350], ['a5', 'Rayos', 450]]],
  zapatos: ['Zapatos', [['z1', 'Tenis rojos', 200], ['z2', 'De lona', 250], ['z3', 'Botas', 350], ['z4', 'Mocasines', 400], ['z5', 'Patines', 900]]]
};
window.AV_OPTS = {
  skin: ['#f6d5bb', '#edbd95', '#d19a70', '#a86d45', '#7a4a2e', '#55321f'], hc: ['#17120f', '#4a2a18', '#8a4a20', '#d6a04a', '#a9a9ad', '#b5342b', '#4b62c9'],
  shirt: ['#2f6fd0', '#c23b3b', '#1c8a6b', '#f0a51d', '#c23b7a', '#6b4fa0', '#2b2d33'], bg: ['#cfe3ff', '#ffd3e6', '#c9f0df', '#ffe6b0', '#e5daf7', '#ffd6cc', '#e4e4e0'],
  hair: [['corto', 'Corto'], ['lado', 'De lado'], ['punta', 'En punta'], ['rapado', 'Rapado'], ['fleco', 'Flequillo'], ['rizo', 'Rizado'], ['afro', 'Afro'], ['largo', 'Largo'], ['bob', 'Melena corta'], ['trenza', 'Trenza'], ['mono', 'Moño'], ['coletas', 'Coletas']],
  pant: ['#3d4f7c', '#2b2d33', '#8a6b4a', '#5b7a5a', '#8b2f3f']
};
const back = {
  largo: '<path d="M27 58Q24 18 60 18t33 40l5 46q-14 8-24 4H46q-12 4-24-4z"/>', afro: '<circle cx="60" cy="42" r="37"/><circle cx="29" cy="54" r="14"/><circle cx="91" cy="54" r="14"/>',
  bob: '<path d="M27 56Q26 18 60 18t33 38v22q0 8-9 8H36q-9 0-9-8z"/>', trenza: '<path d="M30 58Q26 20 60 20t30 38z"/><circle cx="91" cy="72" r="9"/><circle cx="94" cy="86" r="8"/><circle cx="93" cy="99" r="7"/><circle cx="91" cy="109" r="5"/>',
  mono: '<circle cx="60" cy="15" r="13"/>', coletas: '<circle cx="22" cy="56" r="13"/><circle cx="98" cy="56" r="13"/><path d="M15 58q-4 22 6 28 10-8 9-26zM105 58q4 22-6 28-10-8-9-26z"/>'
};
const cap = 'M32 52Q30 21 60 21t28 31';
const front = {
  corto: `<path d="${cap}q-4-13-13-16-18 6-31 1-10 4-12 15z"/>`, lado: `<path d="${cap}q-3-12-10-16-22 4-34-3-9 7-12 19z"/>`, punta: '<path d="M32 52Q28 32 36 26l2-9 9 5 5-10 9 8 8-8 5 11 9-3 1 11q6 8 4 21-4-12-12-15H44q-9 4-12 15z"/>',
  rapado: `<path d="${cap}q-5-16-14-17H46q-10 2-14 17z" opacity=".55"/>`, fleco: `<path d="${cap}l-6-8-7 6-8-7-8 7-8-7-8 7-6-5z"/>`,
  rizo: '<circle cx="37" cy="37" r="10"/><circle cx="47" cy="27" r="11"/><circle cx="61" cy="24" r="11"/><circle cx="75" cy="28" r="11"/><circle cx="84" cy="39" r="9"/><circle cx="60" cy="33" r="9"/>',
  afro: `<path d="${cap}q-7-13-28-14-22 1-28 14z"/>`, largo: `<path d="${cap}q-10-4-22-19-10 16-34 19z"/>`, bob: `<path d="${cap}q-2-7-5-10H37q-3 3-5 10z"/>`,
  trenza: `<path d="${cap}q-14-4-28-19-10 15-28 19z"/>`, mono: `<path d="${cap}q-8-15-28-16-20 1-28 16z"/>`, coletas: `<path d="${cap}q-12-6-28-20-14 14-28 20z"/>`
};
const E = v => String(v).replace(/[^#\w-]/g, '');
const star5 = (x, y, r) => `<path d="M${Array.from({ length: 10 }, (_, i) => { const q = i % 2 ? r * .45 : r, t = i * Math.PI / 5 - Math.PI / 2; return `${(x + q * Math.cos(t)).toFixed(1)} ${(y + q * Math.sin(t)).toFixed(1)}`; }).join('L')}z"/>`;
const two = f => f(31) + f(89);
const GAFAS = {
  g1: y => `<g fill="#fff4" stroke="#8a5a1c" stroke-width="2.4"><circle cx="48" cy="${y}" r="9.5"/><circle cx="72" cy="${y}" r="9.5"/><path d="M57.5 ${y}h5"/></g>`,
  g2: y => `<g fill="#fff3" stroke="#17181d" stroke-width="3.4"><rect x="38" y="${y - 7}" width="19" height="15" rx="4"/><rect x="63" y="${y - 7}" width="19" height="15" rx="4"/><path d="M57 ${y - 2}h6"/></g>`,
  g3: y => `<g fill="#17181d"><path d="M37 ${y - 7}h21q1 16-10 16T37 ${y - 7}zM62 ${y - 7}h21q0 16-11 16T62 ${y - 7}z"/><path d="M36 ${y - 8}h48v3H36z"/></g><path d="M42 ${y - 3}l6 0M67 ${y - 3}l6 0" stroke="#fff8" stroke-width="2"/>`,
  g4: y => [48, 72].map(x => `<path d="M${x} ${y + 10}q-12-8-10-15 4-7 10-1 6-6 10 1 2 7-10 15z" fill="#ff5d8f99" stroke="#c81e5b" stroke-width="2.4"/>`).join('') + `<path d="M56 ${y - 4}h8" stroke="#c81e5b" stroke-width="2.4"/>`,
  g5: y => `<path d="M34 ${y - 8}h52l-3 13q-10 5-19 0h-8q-9 5-19 0z" fill="#12c2c9" stroke="#0d3b52" stroke-width="2.4"/><path d="M40 ${y - 3}h26" stroke="#fff" stroke-width="2.4" opacity=".8"/>`
};
const GORRO = {
  h1: '<path d="M30 44q0-27 30-27t30 27z" fill="#d6362c"/><path d="M29 41h64q11 1 13 8-31-5-77-1z" fill="#a3241c"/><circle cx="60" cy="18" r="3" fill="#a3241c"/>',
  h2: '<path d="M30 40q0-27 30-27t30 27z" fill="#2f7fc1"/><rect x="28" y="36" width="64" height="12" rx="6" fill="#1d5a8e"/><circle cx="60" cy="11" r="8" fill="#fff"/><path d="M40 36v12M50 36v12M60 36v12M70 36v12M80 36v12" stroke="#2f7fc1" stroke-width="2"/>',
  h3: '<path d="M26 38q-6-20 26-22 36-2 42 12 4 10-10 11-30-6-58-1z" fill="#8b2f3f"/><path d="M31 40q28-8 57 0v4q-28-7-57 0z" fill="#641d2b"/><path d="M58 16l2-7" stroke="#641d2b" stroke-width="3" stroke-linecap="round"/>',
  h4: '<ellipse cx="60" cy="40" rx="50" ry="10" fill="#efe0bd"/><ellipse cx="60" cy="40" rx="50" ry="10" fill="none" stroke="#2a211b" stroke-width="3" stroke-dasharray="7 5"/><path d="M36 38q1-26 12-27 12 5 24 0 11 1 12 27-24 7-48 0z" fill="#efe0bd"/><path d="M36 34q24 7 48 0v5q-24 7-48 0zM40 21q20 6 40 0v3q-20 6-40 0z" fill="#2a211b"/>',
  h5: '<path d="M33 42l-4-28 16 12 15-20 15 20 16-12-4 28q-27-6-54 0z" fill="#ffc928" stroke="#c98a00" stroke-width="2"/><circle cx="60" cy="31" r="4" fill="#d6362c"/><circle cx="44" cy="33" r="3" fill="#2f7fc1"/><circle cx="76" cy="33" r="3" fill="#2f7fc1"/>'
};
const JAC = { j1: ['#4f7fb5', '#2f5886'], j2: ['#ffcb2e', '#d79a00'], j3: ['#3c6e4c', '#24472f'], j4: ['#26262b', '#0f0f12'], j5: ['#343f66', '#1f2744'] };
const jac = id => { const [c, d] = JAC[id];
  return `<path d="M34 104q2-10 16-12l6 8-3 68H34zM86 104q-2-10-16-12l-6 8 3 68h19z" fill="${c}"/><path d="M50 92l6 8-3 68M70 92l-6 8 3 68" fill="none" stroke="${d}" stroke-width="2.4"/>` + ({
    j1: `<path d="M38 118h11v11H38zM71 118h11v11H71z" fill="none" stroke="${d}" stroke-width="2"/><g fill="#e8c46a"><circle cx="52" cy="136" r="1.6"/><circle cx="51" cy="150" r="1.6"/></g>`,
    j2: `<path d="M40 92q20 14 40 0l4 8q-24 16-48 0z" fill="${d}"/><path d="M38 144h11M71 144h11" stroke="${d}" stroke-width="4"/>`,
    j3: `<path d="M34 160h19v8H34zM67 160h19v8H67z" fill="#e0862a"/><path d="M46 91q14 9 28 0l2 6q-16 10-32 0z" fill="#e0862a"/>`,
    j4: `<path d="M50 92l-9 14 13 8zM70 92l9 14-13 8z" fill="${d}" stroke="#55555e"/><path d="M39 140l10-4M71 136l10 4" stroke="#c9c9cf" stroke-width="2"/>`,
    j5: `<path d="M50 92l-8 12 12 24zM70 92l8 12-12 24z" fill="${d}"/><path d="M73 120h9v3h-9z" fill="#fff"/><circle cx="55" cy="142" r="1.8" fill="#e8c46a"/>` })[id]; };
const leg = (c, y = 222) => `<path d="M34 160h52l1 ${y - 160}H64l-4-${y - 184}-4 ${y - 184}H33z" fill="${c}"/>`;
const PANT = {
  p1: leg('#e0a03a', 192), p2: leg('#1f2126') + '<path d="M36 162l-1 60M84 162l1 60" stroke="#fff" stroke-width="3"/>',
  p3: leg('#77794a') + '<path d="M35 188h12v13H35zM73 188h12v13H73z" fill="#5a5c35"/>', p4: leg('#4a4e58') + '<path d="M46 168v52M74 168v52" stroke="#33363e" stroke-width="2"/>',
  p5: leg('#a83240') + '<path d="M34 172h52M34 190h24M62 190h24M33 208h23M64 208h23" stroke="#f2d7a0" stroke-width="2.4"/><path d="M42 162v58M78 162v58M51 162v58M69 162v58" stroke="#5e1420" stroke-width="2"/>'
};
const R = (b, f) => `<rect x="87" y="147" width="15" height="6" rx="2" transform="rotate(-10 94 150)" fill="${b}"/>${f}`;
const RELOJ = {
  r1: R('#2b2d33', '<rect x="89" y="145" width="11" height="10" rx="2" fill="#2b2d33"/><rect x="91" y="147" width="7" height="6" fill="#9fe0a0"/>'), r2: R('#7a4a24', '<circle cx="94.5" cy="150" r="6" fill="#fff" stroke="#c9c9cf" stroke-width="2"/><path d="M94.5 150v-3.5M94.5 150h2.5" stroke="#17181d" stroke-width="1.3"/>'),
  r3: R('#ff6a2b', '<circle cx="94.5" cy="150" r="6.5" fill="#17181d" stroke="#ff6a2b" stroke-width="2"/><path d="M94.5 150l2.5-3" stroke="#fff" stroke-width="1.5"/>'), r4: R('#e6e6ea', '<rect x="88.5" y="143.5" width="12" height="13" rx="3.5" fill="#0e0f13"/><circle cx="94.5" cy="150" r="3.3" fill="none" stroke="#4be0a5" stroke-width="1.7"/>'),
  r5: R('#e0a800', '<circle cx="94.5" cy="150" r="6.5" fill="#fff3c4" stroke="#e0a800" stroke-width="2.6"/><path d="M94.5 150v-3.5M94.5 150h2.5" stroke="#6b4c00" stroke-width="1.3"/>')
};
const ARETES = {
  a1: '<g fill="none" stroke="#f0b400" stroke-width="2.4">' + two(x => `<circle cx="${x}" cy="73" r="6"/>`) + '</g>', a2: '<g fill="#fff" stroke="#c9c2b8">' + two(x => `<circle cx="${x}" cy="68" r="3.8"/>`) + '</g>',
  a3: '<g fill="#12a5a0">' + two(x => `<path d="M${x} 66q7 11 0 14-7-3 0-14z"/>`) + '</g>', a4: '<g fill="#ffb800" stroke="#b87f00" stroke-width=".8">' + two(x => star5(x, 71, 6.5)) + '</g>', a5: '<g fill="#ff4f6d">' + two(x => `<path d="M${x + 2} 65l-6 9h4l-2 8 7-10h-4z"/>`) + '</g>'
};
const sh = (c, sole, x = '') => `<path d="M31 219h25v13H26q-2-9 5-13zM89 219H64v13h30q2-9-5-13z" fill="${c}"/><path d="M25 229h31v4H25zM64 229h31v4H64z" fill="${sole}"/>${x}`;
const ZAP = {
  z0: sh('#6d7079', '#e9e9ee'), z1: sh('#e0342b', '#fff', '<path d="M38 221l8 5M82 221l-8 5" stroke="#fff" stroke-width="2.4"/>'), z2: sh('#2a5fb8', '#fff', '<path d="M26 227h8v3h-8zM86 227h8v3h-8z" fill="#fff"/><circle cx="48" cy="223" r="2.5" fill="#fff"/><circle cx="72" cy="223" r="2.5" fill="#fff"/>'),
  z3: '<path d="M33 204h23v20H33zM64 204h23v20H64z" fill="#7a4a24"/>' + sh('#7a4a24', '#3a2210', '<path d="M34 206h22M64 206h22" stroke="#e0b070" stroke-width="3"/>'), z4: sh('#5a2a1c', '#2a120b', '<path d="M38 221h11M71 221h11" stroke="#e0a800" stroke-width="2.4"/>'),
  z5: '<path d="M33 208h23v16H33zM64 208h23v16H64z" fill="#fff"/>' + sh('#fff', '#ff4f9a', '<g fill="#12a5a0"><circle cx="32" cy="235" r="4"/><circle cx="49" cy="235" r="4"/><circle cx="71" cy="235" r="4"/><circle cx="88" cy="235" r="4"/></g>')
};
const BOX = { full: '0 0 120 242', head: '0 0 120 120', gafas: '24 28 72 60', gorro: '8 0 104 72', chaqueta: '10 82 100 92', pantalon: '14 152 92 84', reloj: '76 132 34 32', aretes: '18 44 84 46', zapatos: '18 196 84 46' };
/* box: qué parte se ve. Los niños tienen el cuerpo más corto. */
window.avatar = (c, cls = '', box = 'head') => {
  const a = { ...AVATARS[0], ...c }, k = a.k, ey = k ? 60 : 57, er = k ? 4.4 : 3.2, w = a.w || {}, has = (m, id) => Object.hasOwn(m, id || '') ? m[id] : '';
  for (const f of ['skin', 'hc', 'shirt', 'bg', 'pant']) a[f] = E(a[f]);
  const j = Object.hasOwn(JAC, w.chaqueta || '') && w.chaqueta, sl = j ? JAC[j][0] : a.shirt, small = k && box !== 'reloj' && box !== 'pantalon' && box !== 'zapatos' && box !== 'chaqueta';
  return `<span class="av ${cls}"><svg viewBox="${box === 'full' && k ? '0 0 120 212' : BOX[box]}" aria-hidden="true"><rect x="-60" width="240" height="250" fill="${a.bg}"/>
  <g fill="${a.hc}">${a.hair === 'mono' && w.gorro ? '' : back[a.hair] || ''}</g>
  <g${small ? ' transform="translate(9 16) scale(.85 .8)"' : ''}><ellipse cx="60" cy="234" rx="44" ry="5" fill="#0002"/>${w.pantalon === 'p1' ? `<path d="M37 186h17v38H37zM66 186h17v38H66z" fill="${a.skin}"/>` : ''}${has(ZAP, w.zapatos) || ZAP.z0}${has(PANT, w.pantalon) || leg(a.pant)}
  <g stroke-linecap="round" stroke-width="15" fill="none"><path d="M40 105L27 154M80 105l13 49" stroke="${sl}"/></g><g fill="${a.skin}"><circle cx="25.5" cy="163" r="7.5"/><circle cx="94.5" cy="163" r="7.5"/></g>
  <path d="M34 104q2-10 16-12h20q14 2 16 12l1 64H33z" fill="${a.shirt}"/>${j ? jac(j) : '<path d="M41 116l-1 50M79 116l1 50" stroke="#0002" stroke-width="2"/>'}${has(RELOJ, w.reloj)}</g>
  <path d="M50 80h20v14q-10 10-20 0z" fill="${a.skin}"/><path d="M50 86q10 8 20 0v4q-10 8-20 0z" fill="#0002"/>
  <circle cx="32" cy="60" r="6" fill="${a.skin}"/><circle cx="88" cy="60" r="6" fill="${a.skin}"/><path d="${k ? 'M32 52q0-26 28-26t28 26q1 34-28 34T32 52z' : 'M32 50q0-26 28-26t28 26q0 38-28 38T32 50z'}" fill="${a.skin}"/>
  ${a.barba ? `<path d="M32 58q2 34 28 34t28-34q-4 12-14 11-14-4-28 0-10 1-14-11z" fill="${a.hc}"/>` : ''}
  <g fill="#1b1b1f"><circle cx="48" cy="${ey}" r="${er}"/><circle cx="72" cy="${ey}" r="${er}"/></g><g fill="#fff"><circle cx="49.3" cy="${ey - 1.4}" r="1.2"/><circle cx="73.3" cy="${ey - 1.4}" r="1.2"/></g>
  <path d="M43 ${ey - 9}q5-3 10 0M67 ${ey - 9}q5-3 10 0" fill="none" stroke="${a.hc}" stroke-width="2.4" stroke-linecap="round"/><path d="M58 66q2 2.5 4 0" fill="none" stroke="#0005" stroke-width="2" stroke-linecap="round"/>
  ${k ? '<g fill="#e8604a" opacity=".3"><circle cx="41" cy="70" r="4.5"/><circle cx="79" cy="70" r="4.5"/></g>' : ''}
  <path class="m1" d="M51 74q9 7 18 0" fill="none" stroke="${a.barba ? '#fff' : '#7a2a22'}" stroke-width="2.8" stroke-linecap="round"/><ellipse class="m2" cx="60" cy="76" rx="6.5" ry="5" fill="#6b1f1a"/>
  <g fill="${a.hc}">${front[a.hair] || ''}</g>${has(ARETES, w.aretes)}${GAFAS[w.gafas] ? GAFAS[w.gafas](ey) : ''}${has(GORRO, w.gorro)}
  </svg></span>`;
};
})();
