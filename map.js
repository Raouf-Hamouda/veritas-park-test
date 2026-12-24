/* VERITAS, the region (the live home page showed a Google map here). 22 Dec 2026: the map fills the whole block and draws what the sentence says.
   "One hour from Berlin, one hour from Hamburg": the line is the real track of the railway, from the two cities to Wittenberge. It carries sixty marks from the city to the clock, one for each minute.
   Two trains leave at the same moment, one from each city, and the hands of the clock on the site make one full hour while they travel. They arrive together, rest, and leave again.
   The ground is our own (img/region/: relief, woods, water, towns and railways of the open maps, drawn by ../sources/map/ in the red of the page): nothing is asked of another server to show it.
   Only when the visitor goes closer do the streets and houses come from the open map of OpenStreetMap (tiles by OpenFreeMap, free, no key); the buildings of VERITAS stand out in the dark hue.
   A computer: drag at once, the wheel zooms once the map has been clicked. A phone: the page scrolls over the map; a tap enters it, the cross leaves it (as the 3D model). */
(() => {
  const D = document, box = D.querySelector('.vmap'); if (!box) return;
  const V = [11.76847, 52.99112], HAM = [10.0067, 53.5528], BER = [13.3690, 52.5253];   // the clock tower, Hamburg Hbf, Berlin Hbf
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, phone = matchMedia('(pointer:coarse)').matches;
  const $ = s => box.querySelector(s), svg = $('.vm-line'), pin = $('.vmap-pin'), names = [...box.querySelectorAll('.vm-names li')], hands = [...pin.querySelectorAll('.hd')];
  const legs = [...svg.querySelectorAll('g')].map(g => Object.fromEntries([...g.children].map(p => [p.getAttribute('class'), p])));   // Hamburg, Berlin: k rim, b line, r travelled, m minutes, h rim of the train, t train

  // ---- the place on the screen. The view of the region is worked out here, so the line, the towns and the clock stand right before the map library arrives, and without it.
  const RAD = Math.PI / 180, mx = l => (l + 180) / 360, my = l => .5 - Math.log(Math.tan(Math.PI / 4 + l * RAD / 2)) / (2 * Math.PI);
  const home = () => { const W = box.clientWidth, H = box.clientHeight, wide = innerWidth > 820, a = wide ? [W * .47, W * .1, H * .27, H * .24] : [W * .13, W * .13, H * .16, H * .2];   // left, right, top, bottom: what stays free round the line
    const x0 = mx(HAM[0]), x1 = mx(BER[0]), y0 = my(HAM[1]), y1 = my(BER[1]), ws = Math.min((W - a[0] - a[1]) / (x1 - x0), (H - a[2] - a[3]) / (y1 - y0));
    const ox = (x0 + x1) / 2 - ((a[0] + W - a[1]) / 2 - W / 2) / ws, oy = (y0 + y1) / 2 - ((a[2] + H - a[3]) / 2 - H / 2) / ws;
    return { ws, ox, oy, W, H, zoom: Math.log2(ws / 512), center: [ox * 360 - 180, (2 * Math.atan(Math.exp((.5 - oy) * 2 * Math.PI)) - Math.PI / 2) / RAD] } };
  let C = home(), cam = C, map = null, data = null, still = true;   // cam: what the map shows now. still: the visitor has not moved the map
  const look = () => { if (!map) return cam = C; const c = map.getCenter(); cam = { ws: 512 * 2 ** map.getZoom(), ox: mx(c.lng), oy: my(c.lat), W: C.W, H: C.H } };
  const XY = m => [(m[0] - cam.ox) * cam.ws + cam.W / 2, (m[1] - cam.oy) * cam.ws + cam.H / 2], P = l => XY([mx(l[0]), my(l[1])]);

  // ---- the names of the towns: the two cities and Wittenberge first. A name stays inside the map; a small one that would run into another or over the edge changes its side, or waits.
  const cls = (n, k) => n.classList.contains(k), rank = n => cls(n, 'big') || cls(n, 'wi') ? 0 : cls(n, 'hr') ? 1 : 2, order = [...names].sort((a, b) => rank(a) - rank(b)), size = new Map(), meet = (a, b) => a[0] - 7 < b[2] && a[2] + 7 > b[0] && a[1] - 5 < b[3] && a[3] + 5 > b[1];
  let held = []; const hold = () => held = ['.vmap-ctl', '.vm-src'].map(q => { const e = $(q), x = e.offsetLeft, y = e.offsetTop; return [x, y, x + e.offsetWidth, y + e.offsetHeight] });   // no name behind the buttons or the sources
  addEventListener('veritas-lang', () => { size.clear(); held = [] }); D.fonts && D.fonts.ready.then(() => { size.clear(); held = []; lay() });
  const clear = x => innerWidth > 820 ? Math.min(1, Math.max(0, (x / C.W - .335) / .07)) : 1;   // a computer: what the hand moves under the words on the left steps back
  const label = (v, far, town) => { const W = C.W, R = phone || innerWidth < 821 ? 33 : 41, taken = [[v[0] - R, v[1] - R, v[0] + R, v[1] + R], ...(held.length ? held : hold())];
    for (const n of order) { const near = cls(n, 'wi') ? town : far, s = n.firstElementChild, p = P(n.dataset.at.split(',').map(Number)); if (!size.has(n)) size.set(n, [s.offsetWidth, s.offsetHeight]); const [w, h] = size.get(n);
      n.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`; const mid = cls(n, 'up') ? -16 - h : cls(n, 'dn') ? 18 : cls(n, 'wi') ? R + 9 : null, at = (x, y) => [p[0] + x, p[1] + y, p[0] + x + w, p[1] + y + h];
      if (mid !== null) { const dx = Math.max(12 - (p[0] - w / 2), 0) + Math.min(W - 12 - (p[0] + w / 2), 0); s.style.marginLeft = dx.toFixed(1) + 'px'; taken.push(at(-w / 2 + dx, mid)); n.style.opacity = near * clear(p[0] - w / 2 + dx); continue }
      if (cls(n, 'hr')) { const w1 = way[+n.dataset.leg]; if (!w1) continue; const a = on(w1, .36), b = on(w1, .64), c = on(w1, .5), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, up = b[0] > a[0] ? 1 : -1, nx = up * (b[1] - a[1]) / l, ny = -up * (b[0] - a[0]) / l, far = 13 + Math.abs(nx) * w / 2 + Math.abs(ny) * h / 2;   // the hour stands beside the middle of its way
        const x = c[0] + nx * far, y = c[1] + ny * far; n.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; taken.push([x - w / 2, y - h / 2, x + w / 2, y + h / 2]); n.style.opacity = near * clear(x - w / 2); continue }
      const spots = [[false, at(10, -h / 2)], [true, at(-10 - w, -h / 2)]].filter(q => q[1][0] > 8 && q[1][2] < W - 8 && q[1][1] > 8 && q[1][3] < C.H - 8 && !taken.some(k => meet(k, q[1]))), q = spots.find(q => q[0] === n.dataset.lf) || spots[0];
      if (q) { n.classList.toggle('lf', q[0]); taken.push(q[1]) } n.style.opacity = q ? near * clear(q[1][0]) : 0 } };
  // ---- the line, the towns, the clock: laid again at each move of the map
  let rails = null, way = [];
  const on = (w, s) => { const q = s * w.L; let i = 1; while (i < w.d.length - 1 && w.d[i] < q) i++; const a = w.p[i - 1], b = w.p[i], t = (q - w.d[i - 1]) / ((w.d[i] - w.d[i - 1]) || 1); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t] };
  const run = p => { const d = [0]; for (let i = 1; i < p.length; i++) d.push(d[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return d };
  // far away a bend of the track is a corner two or three points wide: there the line is eased over five points on the screen, never two away from the rails; nearer it is the track itself
  const supple = p => { const d = run(p), L = d[d.length - 1], n = Math.round(L / 2.5); if (n > 900 || n < 8) return p; const q = []; let i = 1; for (let k = 0; k <= n; k++) { const x = L * k / n; while (i < d.length - 1 && d[i] < x) i++; const t = (x - d[i - 1]) / ((d[i] - d[i - 1]) || 1); q.push([p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t]) }
    return q.map((a, k) => { const m = Math.min(6, k, n - k); let x = 0, y = 0, s = 0; for (let j = -m; j <= m; j++) { const g = Math.exp(-j * j / 8); x += q[k + j][0] * g; y += q[k + j][1] * g; s += g } return [x / s, y / s] }) };
  const lay = () => { look(); const z = Math.log2(cam.ws / 512), step = (a, b) => Math.min(1, Math.max(0, (b - z) / (b - a))), near = step(9, 9.3), rail = step(10.2, 11.4), town = step(12, 13), v = P(V);   // closer the names of the region leave their place to those of the open map, then the line steps back for the streets; Wittenberge keeps its name under the clock
    svg.style.opacity = rail; const pc = clear(v[0] - 39); pin.style.opacity = pc; pin.style.visibility = pc > .3 ? '' : 'hidden'; pin.style.transform = `translate(${v[0].toFixed(1)}px,${v[1].toFixed(1)}px)`;
    if (rails && rail) { way = rails.map((l, k) => { const p = supple(l.map(XY)), d = run(p);
      const s = 'M' + p.map(q => q[0].toFixed(2) + ' ' + q[1].toFixed(2)).join('L'); for (const c in legs[k]) legs[k][c].setAttribute('d', s); return { p, d, L: d[d.length - 1] } }); show() }
    if (town) label(v, near, town); else names.forEach(n => n.style.opacity = 0) };

  // ---- the hour. Seconds: the line draws itself (INTRO), a breath, the journey (TRIP), the rest (REST), then again.
  const INTRO = 1.9, WAIT = .5, TRIP = 9, REST = 3, A = .22;
  const io = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(2 - 2 * x, 3) / 2, pace = x => x < A ? x * x / (2 * A * (1 - A)) : x > 1 - A ? 1 - (1 - x) * (1 - x) / (2 * A * (1 - A)) : (x - A / 2) / (1 - A);   // a train: it gathers speed, holds it, brakes
  let sec = calm ? INTRO : 0, going = false, seen = false, last = 0;
  const clock = () => (window.veritasTime ? window.veritasTime() : [0, 0]); let start = clock();
  const OFF = 99999, px = x => x.toFixed(2);
  const minutes = (L, p) => { p = Math.max(0, p); const u = L / 60; if (p >= 1) return `0 ${px(u)} ${px(u)} 0`; const n = Math.floor(p * 30), rest = p * L - n * 2 * u; return `0 ${px(u)} ${px(u)} 0 `.repeat(n) + (rest > u ? `0 ${px(u)} ${px(rest - u)} 0 ` : '') + `0 ${OFF}` };   // sixty: a dark one, a white one
  const CAR = phone || innerWidth < 821 ? 7 : 10.5, GAP = 1.4, CARS = 4, LEN = CARS * CAR + (CARS - 1) * GAP;
  const DISC = phone || innerWidth < 821 ? 31 : 39;   // it rolls on until the clock covers the last coach
  const coaches = head => { let end = 0, a = '0 '; for (let i = 0; i < CARS; i++) { const x = head - LEN + i * (CAR + GAP), e = x + CAR, b = Math.max(0, x); if (e <= 0) continue; a += `${px(b - end)} ${px(e - b)} `; end = e } return a + OFF };   // the train is a piece of the line itself, four coaches long: it bends with every curve
  function show() { if (!way.length) return; const p = io(Math.min(1, sec / INTRO)), t = sec - INTRO - WAIT, trips = t > 0 ? Math.floor(t / (TRIP + REST)) : 0, u = t > 0 ? t - trips * (TRIP + REST) : 0;
    const runs = t > 0 && !calm, s = runs ? (u < TRIP ? pace(u / TRIP) : 1) : 0, fade = u > TRIP ? Math.max(0, 1 - (u - TRIP) / 1.1) : 1, set = (e, dash, seen) => { e.style.strokeDasharray = dash; e.style.visibility = seen ? 'visible' : 'hidden' };
    way.forEach((w, k) => { const g = legs[k], head = (w.L + Math.max(0, LEN - DISC)) * s, moves = runs && s > .002 && s < 1;
      if (w.drawn !== p) { w.drawn = p; const d = p < 1 ? `${px(w.L * p)} ${OFF}` : 'none'; set(g.k, d, p > 0); set(g.b, d, p > 0); set(g.m, minutes(w.L, p), p > 0) }
      set(g.r, `${px(head)} ${OFF}`, runs && s > 0); g.r.style.opacity = fade;
      if (moves) { const a = Math.max(0, head - LEN - 1.8); set(g.h, `0 ${px(a)} ${px(head + 1.8 - a)} ${OFF}`, true); set(g.t, coaches(head), true) } else { g.h.style.visibility = g.t.style.visibility = 'hidden' } });
    box.classList.toggle('drawn', p > .82); pin.classList.toggle('hit', runs && u >= TRIP);
    hands[0].setAttribute('transform', `rotate(${(start[0] + 30 * (trips + s)).toFixed(2)} 148 148)`); hands[1].setAttribute('transform', `rotate(${(start[1] + 360 * s).toFixed(2)} 148 148)`) }
  const frame = now => { if (!going) return; sec += Math.min(.05, (now - last) / 1000 || 0); last = now; show(); requestAnimationFrame(frame) };
  const go = on => { if (on === going || calm) return; going = on; if (on) { last = performance.now(); requestAnimationFrame(frame) } };
  new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !seen) { seen = true; start = clock() } go(v) }, { threshold: .35 }).observe(box);
  D.addEventListener('visibilitychange', () => { last = performance.now() });

  // ---- the ground
  const css = getComputedStyle(box), rgb = n => { const s = css.getPropertyValue(n).trim(), h = /^#(..)(..)(..)$/.exec(s); return h ? h.slice(1).map(x => parseInt(x, 16)) : (s.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(v => /srgb/.test(s) ? v * 255 : +v) };
  const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`, dark = rgb('--h-dark'), muted = rgb('--h-muted'), pale = rgb('--h-pastel'), white = [255, 255, 255];
  const ground = mix(pale, pale, 0), water = '#CB908E', wood = '#F7D8D6', town = '#E3BAB8', house = mix(pale, muted, .5), street = mix(pale, white, .92);   // water, woods and towns as on our own ground, so one passes into the other
  const far = (a, b = 9.7, c = 11) => ['interpolate', ['linear'], ['zoom'], b, a, c, 0], close = (a, b = 9, c = 10.2) => ['interpolate', ['linear'], ['zoom'], b, 0, c, a];
  // our ground is cut into pictures of 512 points: the whole region, and closer the country between the two cities
  const BOX = [5.2, 49.9, 16.2, 56.3], pic = (z, x, y) => new URL('img/region/', D.baseURI).href + `${z}/${x}/${y}.webp?v=1`, sheet = (a, b, box) => ({ type: 'raster', tiles: [pic('{z}', '{x}', '{y}')], tileSize: 256, minzoom: a, maxzoom: b, bounds: box });
  const plain = $('.vmap-g'), paper = () => { if (map || !data) return; plain.textContent = ''; const z = Math.max(6, Math.min(8, Math.round(C.zoom + 1))), n = 2 ** z, u = C.ws / n, X = C.ox * n - C.W / 2 / u, Y = C.oy * n - C.H / 2 / u, r = Math.round, in01 = (v, a, b) => Math.min(Math.max(Math.floor(v), Math.floor(a * n)), Math.floor(b * n));   // the same pictures without the map library: there before it arrives, and where it cannot run
    for (let y = in01(Y, my(BOX[3]), my(BOX[1])); y <= in01(Y + C.H / u, my(BOX[3]), my(BOX[1])); y++) for (let x = in01(X, mx(BOX[0]), mx(BOX[2])); x <= in01(X + C.W / u, mx(BOX[0]), mx(BOX[2])); x++) { const i = new Image(), a = r((x - X) * u), b = r((y - Y) * u); i.alt = ''; i.src = pic(z, x, y); i.style.cssText = `left:${a}px;top:${b}px;width:${r((x + 1 - X) * u) - a}px;height:${r((y + 1 - Y) * u) - b}px`; plain.append(i) } };
  // the pictures the flight to the site passes are fetched while the visitor looks at the region: it never waits for them
  const ahead = () => { if (navigator.connection && navigator.connection.saveData) return; for (const z of [9, 10]) { const n = 2 ** z, x = Math.floor(mx(V[0]) * n), y = Math.floor(my(V[1]) * n); for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) new Image().src = pic(z, x + i, y + j) } };
  const layer = (id, more = {}) => ({ id, type: 'raster', source: id, paint: { 'raster-opacity': far(1), 'raster-fade-duration': 260 }, ...more });
  const style = () => ({ version: 8, glyphs: new URL('fonts/map/', D.baseURI).href + '{fontstack}/{range}.pbf',
    sources: { region: sheet(6, 8, BOX), between: sheet(9, 9, [9.5, 52.15, 13.9, 53.85]), round: sheet(10, 10, [9.5, 52.15, 13.9, 53.85]), site: { type: 'geojson', data: { type: 'Feature', properties: {}, geometry: { type: 'MultiPolygon', coordinates: data.site.map(r => [r]) } } } },
    layers: [{ id: 'ground', type: 'background', paint: { 'background-color': ground } }, layer('region'), layer('between'), layer('round'),
      { id: 'site', type: 'fill', source: 'site', minzoom: 12, paint: { 'fill-color': `rgb(${dark.join(',')})`, 'fill-opacity': close(1, 12.4, 13.4) } }] });
  // closer than the region: water, streets and houses of OpenStreetMap, asked for the first time the visitor goes there
  let deep = false; const streets = () => { if (deep || !map || !map.isStyleLoaded()) return; deep = true; const src = { source: 'osm' };
    map.addSource('osm', { type: 'vector', url: 'https://tiles.openfreemap.org/planet' });
    const add = (l, before = 'site') => map.addLayer({ ...src, minzoom: 8, ...l }, before), kind = (...k) => ['in', ['get', 'class'], ['literal', k]], wide = (a, b) => ['interpolate', ['exponential', 1.6], ['zoom'], 9, a, 17, b];
    add({ id: 'o-town', type: 'fill', 'source-layer': 'landuse', filter: kind('residential', 'suburb', 'neighbourhood', 'commercial', 'industrial', 'retail'), paint: { 'fill-color': town, 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 9, 0, 10.2, 1, 13, 1, 14.4, 0] } });
    add({ id: 'o-green', type: 'fill', 'source-layer': 'landcover', filter: kind('wood', 'grass'), paint: { 'fill-color': wood, 'fill-opacity': close(1) } });
    add({ id: 'o-water', type: 'fill', 'source-layer': 'water', paint: { 'fill-color': water, 'fill-opacity': close(1) } });
    add({ id: 'o-river', type: 'line', 'source-layer': 'waterway', paint: { 'line-color': water, 'line-width': 1.4, 'line-opacity': close(1) } });
    add({ id: 'o-small', type: 'line', 'source-layer': 'transportation', minzoom: 12, filter: kind('minor', 'service', 'track', 'path'), layout: { 'line-cap': 'round' }, paint: { 'line-color': street, 'line-width': wide(.3, 9), 'line-opacity': close(1, 12, 13.4) } });
    add({ id: 'o-road', type: 'line', 'source-layer': 'transportation', filter: kind('secondary', 'tertiary'), layout: { 'line-cap': 'round' }, paint: { 'line-color': street, 'line-width': wide(.6, 15), 'line-opacity': close(1, 9.5, 11) } });
    add({ id: 'o-main', type: 'line', 'source-layer': 'transportation', filter: kind('motorway', 'trunk', 'primary'), layout: { 'line-cap': 'round' }, paint: { 'line-color': street, 'line-width': wide(1.6, 19), 'line-opacity': close(1) } });
    add({ id: 'o-rail', type: 'line', 'source-layer': 'transportation', filter: kind('rail'), paint: { 'line-color': mix(pale, dark, .55), 'line-width': wide(.8, 2.4), 'line-opacity': close(1) } });
    add({ id: 'o-house', type: 'fill', 'source-layer': 'building', minzoom: 12.5, paint: { 'fill-color': house, 'fill-opacity': close(1, 13, 14) } });
    add({ id: 'o-names', type: 'symbol', 'source-layer': 'place', minzoom: 9, filter: ['all', kind('city', 'town', 'village', 'suburb'), ['!=', ['get', 'name'], 'Wittenberge']], layout: { 'text-variable-anchor': ['center', 'bottom', 'top', 'left', 'right'], 'text-radial-offset': .9, 'text-justify': 'auto', 'text-field': ['coalesce', ['get', 'name:latin'], ['get', 'name']], 'text-font': ['VHead'], 'text-transform': 'uppercase', 'text-size': ['match', ['get', 'class'], 'city', 18, 'town', 15, 12], 'text-letter-spacing': .07, 'text-max-width': 14, 'text-padding': 8 }, paint: { 'text-color': `rgb(${dark.join(',')})`, 'text-halo-color': ground, 'text-halo-width': 1.4, 'text-halo-blur': .6, 'text-opacity': close(1, 9.2, 9.5) } }, undefined);
    // the names keep clear of the line, of the trains and of the clock: two layers without a picture that only hold their place
    map.addImage('room', { width: 10, height: 10, data: new Uint8Array(400) }); const room = (id, geometry, max, layout) => { map.addSource(id, { type: 'geojson', data: { type: 'Feature', properties: {}, geometry } }); map.addLayer({ id, type: 'symbol', source: id, minzoom: 8, maxzoom: max, layout: { 'icon-image': 'room', 'icon-allow-overlap': true, ...layout } }) };
    room('room-line', { type: 'MultiLineString', coordinates: [data.ham, data.ber] }, 11.4, { 'symbol-placement': 'line', 'symbol-spacing': 12, 'icon-rotation-alignment': 'viewport' }); room('room-clock', { type: 'Point', coordinates: V }, 13, { 'icon-size': 13, 'icon-offset': [0, 1.8] }) };

  const build = () => { if (map || !window.maplibregl || !data) return;
    try { map = new maplibregl.Map({ container: $('.vmap-c'), style: style(), center: C.center, zoom: C.zoom, minZoom: C.zoom - .35, maxZoom: 17.5, maxBounds: [[BOX[0], BOX[1]], [BOX[2], BOX[3]]], renderWorldCopies: false, attributionControl: false, scrollZoom: false, dragRotate: false, pitchWithRotate: false, touchPitch: false, dragPan: !phone, touchZoomRotate: !phone, fadeDuration: 200 }) } catch (e) { map = null; return }   // no graphics: the line, the towns and the clock stay, on the plain ground
    map.touchZoomRotate.disableRotation(); map.on('move', lay); map.on('zoom', () => { if (map.getZoom() > 8.3) streets() });
    for (const e of ['dragstart', 'zoomstart']) map.on(e, x => { if (x.originalEvent) still = false });
    map.on('load', () => { box.classList.add('ready'); lay(); setTimeout(() => plain.textContent = '', 1500); setTimeout(ahead, 1800) });
    // a click lets the wheel zoom (a computer); leaving the map gives the wheel back to the page
    box.addEventListener('click', () => { if (!phone) map.scrollZoom.enable() }); box.addEventListener('mouseleave', () => map && map.scrollZoom.disable()) };
  const fly = site => { if (!map) return; still = !site; const wide = innerWidth > 820;
    if (site) { map.flyTo({ center: V, zoom: wide ? 15.7 : 15.1, offset: [wide ? box.clientWidth * .2 : 0, 0], curve: 1.42, speed: 1.15, essential: false }); return }
    C = home(); map.flyTo({ center: C.center, zoom: C.zoom, curve: 1.42, speed: 1.3, essential: false }) };
  box.querySelectorAll('[data-map]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); const a = b.dataset.map; if (!map) return;
    if (a === 'in') { still = false; map.zoomIn() } else if (a === 'out') { still = false; map.zoomOut() } else if (a === 'site') fly(true); else if (a === 'region') fly(false);
    else if (a === 'leave') { box.classList.remove('live'); map.dragPan.disable(); map.touchZoomRotate.disable(); if (!still) fly(false) } }));
  if (phone) $('.vmap-c').addEventListener('click', () => { if (!map || box.classList.contains('live')) return; box.classList.add('live'); map.dragPan.enable(); map.touchZoomRotate.enable(); map.touchZoomRotate.disableRotation() });
  new ResizeObserver(() => { const n = home(); if (Math.abs(n.W - C.W) < 1 && Math.abs(n.H - C.H) < 1) return; C = n; size.clear(); held = []; paper(); if (map) { map.resize(); map.setMinZoom(Math.min(map.getMinZoom(), C.zoom - .35)); if (still) map.jumpTo({ center: C.center, zoom: C.zoom }) } lay() }).observe(box);
  lay();

  // the tracks (10 K), the pictures of the ground (300 K) and the map library (800 K) are asked for only when the block comes near
  new IntersectionObserver((es, ob) => { if (!es[0].isIntersecting) return; ob.disconnect();
    fetch('img/region.json?v=2').then(r => r.json()).then(j => { data = j; rails = [j.ham, j.ber].map(l => l.map(q => [mx(q[0]), my(q[1])])); paper(); lay(); if (calm) show(); build() }).catch(() => {});
    const l = D.createElement('link'); l.rel = 'stylesheet'; l.href = 'lib/maplibre-gl.css'; D.head.append(l);
    const s = D.createElement('script'); s.src = 'lib/maplibre-gl.js'; s.onload = build; D.body.append(s) }, { rootMargin: '150% 0px' }).observe(box);
})();
