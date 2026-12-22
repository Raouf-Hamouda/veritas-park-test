/* VERITAS, the region (the live home page showed a Google map here). Rewritten on 22 Dec 2026: the map fills the whole block and draws what the sentence says.
   "One hour from Berlin, one hour from Hamburg": the real railway line runs from the two cities to Wittenberge. Two trains leave at the same moment, one from each city,
   and the hands of the clock on the site make one full hour while they travel. They arrive together, rest, and leave again.
   The ground of the region is our own file (img/region.json: sea, lakes, the Elbe, towns, railways, drawn by ../sources/map/region_map.py): nothing is asked of another server to show it.
   Only when the visitor goes closer do the streets and houses come from the open map of OpenStreetMap (tiles by OpenFreeMap, free, no key); the buildings of VERITAS stand out in the dark hue.
   A computer: drag at once, the wheel zooms once the map has been clicked. A phone: the page scrolls over the map; a tap enters it, the cross leaves it (as the 3D model). */
(() => {
  const D = document, box = D.querySelector('.vmap'); if (!box) return;
  const V = [11.76847, 52.99112], HAM = [10.0067, 53.5528], BER = [13.3690, 52.5253];   // the clock tower, Hamburg Hbf, Berlin Hbf
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, phone = matchMedia('(pointer:coarse)').matches;
  const $ = s => box.querySelector(s), svg = $('.vm-line'), pin = $('.vmap-pin'), names = [...box.querySelectorAll('.vm-names li')], hands = [...pin.querySelectorAll('.hd')];
  const base = [...svg.querySelectorAll('.b')], run = [...svg.querySelectorAll('.r')], cars = [...svg.querySelectorAll('.t')];

  // ---- the place on the screen. The view of the region is worked out here, so the line, the towns and the clock stand right before the map library arrives, and without it.
  const RAD = Math.PI / 180, mx = l => (l + 180) / 360, my = l => .5 - Math.log(Math.tan(Math.PI / 4 + l * RAD / 2)) / (2 * Math.PI);
  const home = () => { const W = box.clientWidth, H = box.clientHeight, wide = innerWidth > 820, a = wide ? [W * .47, W * .1, H * .27, H * .2] : [W * .13, W * .13, H * .16, H * .2];   // left, right, top, bottom: what stays free round the line
    const x0 = mx(HAM[0]), x1 = mx(BER[0]), y0 = my(HAM[1]), y1 = my(BER[1]), ws = Math.min((W - a[0] - a[1]) / (x1 - x0), (H - a[2] - a[3]) / (y1 - y0));
    const ox = (x0 + x1) / 2 - ((a[0] + W - a[1]) / 2 - W / 2) / ws, oy = (y0 + y1) / 2 - ((a[2] + H - a[3]) / 2 - H / 2) / ws;
    return { ws, ox, oy, W, H, zoom: Math.log2(ws / 512), center: [ox * 360 - 180, (2 * Math.atan(Math.exp((.5 - oy) * 2 * Math.PI)) - Math.PI / 2) / RAD] } };
  let C = home(), map = null, data = null, still = true;   // still: the visitor has not moved the map
  const P = l => { if (map) { const p = map.project(l); return [p.x, p.y] } return [(mx(l[0]) - C.ox) * C.ws + C.W / 2, (my(l[1]) - C.oy) * C.ws + C.H / 2] };

  // ---- the names of the towns: the two cities and Wittenberge first. A name stays inside the map; a small one that would run into another or over the edge changes its side, or waits.
  const cls = (n, k) => n.classList.contains(k), rank = n => cls(n, 'big') || cls(n, 'wi') ? 0 : cls(n, 'hr') ? 1 : 2, order = [...names].sort((a, b) => rank(a) - rank(b)), size = new Map(), meet = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
  addEventListener('veritas-lang', () => size.clear()); D.fonts && D.fonts.ready.then(() => { size.clear(); lay() });
  const label = (v, near) => { const W = C.W, R = phone || innerWidth < 821 ? 33 : 41, taken = [[v[0] - R, v[1] - R, v[0] + R, v[1] + R]];
    for (const n of order) { const s = n.firstElementChild, p = P(n.dataset.at.split(',').map(Number)); if (!size.has(n)) size.set(n, [s.offsetWidth, s.offsetHeight]); const [w, h] = size.get(n);
      n.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`; const mid = cls(n, 'up') ? -16 - h : cls(n, 'dn') ? 18 : cls(n, 'wi') ? R + 9 : null, at = (x, y) => [p[0] + x, p[1] + y, p[0] + x + w, p[1] + y + h];
      if (mid !== null) { const dx = Math.max(12 - (p[0] - w / 2), 0) + Math.min(W - 12 - (p[0] + w / 2), 0); s.style.marginLeft = dx.toFixed(1) + 'px'; taken.push(at(-w / 2 + dx, mid)); n.style.opacity = near; continue }
      if (cls(n, 'hr')) { taken.push(at(-6, -h)); n.style.opacity = near; continue }
      const spots = [[false, at(10, -h / 2)], [true, at(-10 - w, -h / 2)]].filter(q => q[1][0] > 8 && q[1][2] < W - 8 && !taken.some(k => meet(k, q[1]))), q = spots.find(q => q[0] === n.dataset.lf) || spots[0];
      if (q) { n.classList.toggle('lf', q[0]); taken.push(q[1]) } n.style.opacity = q ? near : 0 } };
  // ---- the line, the towns, the clock: laid again at each move of the map
  let way = [];
  const lay = () => { const near = map ? Math.min(1, Math.max(0, (10 - map.getZoom()) / 1.2)) : 1;   // close to the town the drawing steps back for the streets
    svg.style.opacity = near; const v = P(V); if (near) label(v, near); else names.forEach(n => n.style.opacity = 0);
    pin.style.transform = `translate(${v[0].toFixed(1)}px,${v[1].toFixed(1)}px)`;
    if (!data || !near) return;
    way = [data.ham, data.ber].map(l => { const p = l.map(P); p[p.length - 1] = v; const d = [0]; for (let i = 1; i < p.length; i++) d.push(d[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return { p, d, L: d[d.length - 1] } });
    way.forEach((w, k) => { const s = 'M' + w.p.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L'); base[k].setAttribute('d', s); run[k].setAttribute('d', s) }); show() };
  const at = (w, s) => { let q = s * w.L, i = 1; while (i < w.d.length - 1 && w.d[i] < q) i++; const a = w.p[i - 1], b = w.p[i], t = (q - w.d[i - 1]) / ((w.d[i] - w.d[i - 1]) || 1); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD] };

  // ---- the hour. Seconds: the line draws itself (INTRO), a breath, the journey (TRIP), the rest (REST), then again.
  const INTRO = 1.9, WAIT = .5, TRIP = 9, REST = 3, A = .22;
  const io = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(2 - 2 * x, 3) / 2, train = x => x < A ? x * x / (2 * A * (1 - A)) : x > 1 - A ? 1 - (1 - x) * (1 - x) / (2 * A * (1 - A)) : (x - A / 2) / (1 - A);   // a train: it gathers speed, holds it, brakes
  let sec = calm ? INTRO : 0, going = false, seen = false, last = 0;
  const clock = () => (window.veritasTime ? window.veritasTime() : [0, 0]); let start = clock();
  function show() { if (!way.length) return; const p = io(Math.min(1, sec / INTRO)), t = sec - INTRO - WAIT, trips = t > 0 ? Math.floor(t / (TRIP + REST)) : 0, u = t > 0 ? t - trips * (TRIP + REST) : 0;
    const on = t > 0 && !calm, s = on ? (u < TRIP ? train(u / TRIP) : 1) : 0, fade = u > TRIP ? Math.max(0, 1 - (u - TRIP) / 1.1) : 1;
    way.forEach((w, k) => { base[k].style.strokeDasharray = p < 1 ? `${(w.L * p).toFixed(1)} 9999` : 'none'; base[k].style.visibility = p > 0 ? 'visible' : 'hidden';
      run[k].style.visibility = on && s > 0 ? 'visible' : 'hidden'; if (on) { run[k].style.strokeDasharray = `${(w.L * s).toFixed(1)} 9999`; run[k].style.opacity = fade }
      const moving = on && s > .004 && s < 1; cars[k].style.visibility = moving ? 'visible' : 'hidden'; if (moving) { const q = at(w, s); cars[k].setAttribute('transform', `translate(${q[0].toFixed(1)} ${q[1].toFixed(1)}) rotate(${q[2].toFixed(1)})`) } });
    box.classList.toggle('drawn', p > .82); pin.classList.toggle('hit', on && u >= TRIP);
    hands[0].setAttribute('transform', `rotate(${(start[0] + 30 * (trips + s)).toFixed(2)} 148 148)`); hands[1].setAttribute('transform', `rotate(${(start[1] + 360 * s).toFixed(2)} 148 148)`) }
  const frame = now => { if (!going) return; sec += Math.min(.05, (now - last) / 1000 || 0); last = now; show(); requestAnimationFrame(frame) };
  const go = on => { if (on === going || calm) return; going = on; if (on) { last = performance.now(); requestAnimationFrame(frame) } };
  new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !seen) { seen = true; start = clock() } go(v) }, { threshold: .35 }).observe(box);
  D.addEventListener('visibilitychange', () => { last = performance.now() });

  // ---- the ground
  const css = getComputedStyle(box), rgb = n => { const s = css.getPropertyValue(n).trim(), h = /^#(..)(..)(..)$/.exec(s); return h ? h.slice(1).map(x => parseInt(x, 16)) : (s.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(v => /srgb/.test(s) ? v * 255 : +v) };
  const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`, dark = rgb('--h-dark'), muted = rgb('--h-muted'), pale = rgb('--h-pastel'), white = [255, 255, 255];
  const ground = mix(pale, pale, 0), water = mix(pale, muted, .3), river = mix(pale, muted, .74), town = mix(pale, dark, .13), rail = mix(pale, dark, .3), house = mix(pale, muted, .42), street = mix(pale, white, .92);
  const far = (a, b = 9.2, c = 10.6) => ['interpolate', ['linear'], ['zoom'], b, a, c, 0], close = (a, b = 8.6, c = 9.8) => ['interpolate', ['linear'], ['zoom'], b, 0, c, a];
  const geo = (type, list) => ({ type: 'geojson', data: { type: 'Feature', properties: {}, geometry: { type, coordinates: list } } });
  const style = () => ({ version: 8, glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    sources: { sea: geo('MultiPolygon', data.sea), lakes: geo('MultiPolygon', data.lakes), towns: geo('MultiPolygon', data.towns), elbe: geo('MultiLineString', data.elbe), rivers: geo('MultiLineString', data.rivers), rails: geo('MultiLineString', data.rails), borders: geo('MultiLineString', data.borders), site: geo('MultiPolygon', data.site.map(r => [r])) },
    layers: [{ id: 'ground', type: 'background', paint: { 'background-color': ground } },
      { id: 'towns', type: 'fill', source: 'towns', paint: { 'fill-color': town, 'fill-opacity': far(1) } },
      { id: 'borders', type: 'line', source: 'borders', paint: { 'line-color': rail, 'line-width': .9, 'line-dasharray': [1, 3.5], 'line-opacity': far(.8) } },
      { id: 'rails', type: 'line', source: 'rails', paint: { 'line-color': rail, 'line-width': .8, 'line-opacity': far(.62) } },
      { id: 'rivers', type: 'line', source: 'rivers', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': water, 'line-width': 1.6, 'line-opacity': far(1) } },
      { id: 'sea', type: 'fill', source: 'sea', paint: { 'fill-color': water, 'fill-opacity': far(1) } },
      { id: 'lakes', type: 'fill', source: 'lakes', paint: { 'fill-color': water, 'fill-opacity': far(1) } },
      { id: 'elbe', type: 'line', source: 'elbe', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': river, 'line-width': ['interpolate', ['linear'], ['zoom'], 5, 2, 7, 3.4, 9, 6], 'line-opacity': far(1) } },
      { id: 'site', type: 'fill', source: 'site', minzoom: 12, paint: { 'fill-color': `rgb(${dark.join(',')})`, 'fill-opacity': close(1, 12.4, 13.4) } }] });
  // closer than the region: water, streets and houses of OpenStreetMap, asked for the first time the visitor goes there
  let deep = false; const streets = () => { if (deep || !map || !map.isStyleLoaded()) return; deep = true; const src = { source: 'osm' };
    map.addSource('osm', { type: 'vector', url: 'https://tiles.openfreemap.org/planet' });
    const add = (l, before = 'site') => map.addLayer({ ...src, minzoom: 8, ...l }, before), kind = (...k) => ['in', ['get', 'class'], ['literal', k]], wide = (a, b) => ['interpolate', ['exponential', 1.6], ['zoom'], 9, a, 17, b];
    add({ id: 'o-green', type: 'fill', 'source-layer': 'landcover', filter: kind('wood', 'grass'), paint: { 'fill-color': mix(pale, dark, .05), 'fill-opacity': close(1) } });
    add({ id: 'o-water', type: 'fill', 'source-layer': 'water', paint: { 'fill-color': water, 'fill-opacity': close(1) } });
    add({ id: 'o-river', type: 'line', 'source-layer': 'waterway', paint: { 'line-color': water, 'line-width': 1.4, 'line-opacity': close(1) } });
    add({ id: 'o-small', type: 'line', 'source-layer': 'transportation', minzoom: 12, filter: kind('minor', 'service', 'track', 'path'), layout: { 'line-cap': 'round' }, paint: { 'line-color': street, 'line-width': wide(.3, 9), 'line-opacity': close(1, 12, 13.4) } });
    add({ id: 'o-road', type: 'line', 'source-layer': 'transportation', filter: kind('secondary', 'tertiary'), layout: { 'line-cap': 'round' }, paint: { 'line-color': street, 'line-width': wide(.6, 15), 'line-opacity': close(1, 9.5, 11) } });
    add({ id: 'o-main', type: 'line', 'source-layer': 'transportation', filter: kind('motorway', 'trunk', 'primary'), layout: { 'line-cap': 'round' }, paint: { 'line-color': street, 'line-width': wide(1.6, 19), 'line-opacity': close(1) } });
    add({ id: 'o-rail', type: 'line', 'source-layer': 'transportation', filter: kind('rail'), paint: { 'line-color': mix(pale, dark, .55), 'line-width': wide(.8, 2.4), 'line-opacity': close(1) } });
    add({ id: 'o-house', type: 'fill', 'source-layer': 'building', minzoom: 12.5, paint: { 'fill-color': house, 'fill-opacity': close(1, 13, 14) } });
    add({ id: 'o-names', type: 'symbol', 'source-layer': 'place', minzoom: 9, filter: kind('city', 'town', 'village', 'suburb'), layout: { 'text-field': ['coalesce', ['get', 'name:latin'], ['get', 'name']], 'text-font': ['Noto Sans Regular'], 'text-size': ['match', ['get', 'class'], 'city', 17, 'town', 15, 12], 'text-letter-spacing': .04 }, paint: { 'text-color': `rgb(${dark.join(',')})`, 'text-halo-color': ground, 'text-halo-width': 1.6, 'text-opacity': close(1, 9.4, 10.2) } }, undefined) };

  const build = () => { if (map || !window.maplibregl || !data) return;
    try { map = new maplibregl.Map({ container: $('.vmap-c'), style: style(), center: C.center, zoom: C.zoom, minZoom: C.zoom - .35, maxZoom: 17.5, maxBounds: [[5.2, 50.8], [16.2, 55.3]], renderWorldCopies: false, attributionControl: false, scrollZoom: false, dragRotate: false, pitchWithRotate: false, touchPitch: false, dragPan: !phone, touchZoomRotate: !phone, fadeDuration: 200 }) } catch (e) { map = null; return }   // no graphics: the line, the towns and the clock stay, on the plain ground
    map.touchZoomRotate.disableRotation(); map.on('move', lay); map.on('zoom', () => { if (map.getZoom() > 8.3) streets() });
    for (const e of ['dragstart', 'zoomstart']) map.on(e, x => { if (x.originalEvent) still = false });
    map.on('load', () => { box.classList.add('ready'); lay() });
    // a click lets the wheel zoom (a computer); leaving the map gives the wheel back to the page
    box.addEventListener('click', () => { if (!phone) map.scrollZoom.enable() }); box.addEventListener('mouseleave', () => map && map.scrollZoom.disable()) };
  const fly = site => { if (!map) return; still = !site; const wide = innerWidth > 820;
    if (site) { map.flyTo({ center: V, zoom: wide ? 15.7 : 15.1, offset: [wide ? box.clientWidth * .2 : 0, 0], curve: 1.42, speed: 1.15, essential: false }); return }
    C = home(); map.flyTo({ center: C.center, zoom: C.zoom, curve: 1.42, speed: 1.3, essential: false }) };
  box.querySelectorAll('[data-map]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); const a = b.dataset.map; if (!map) return;
    if (a === 'in') { still = false; map.zoomIn() } else if (a === 'out') { still = false; map.zoomOut() } else if (a === 'site') fly(true); else if (a === 'region') fly(false);
    else if (a === 'leave') { box.classList.remove('live'); map.dragPan.disable(); map.touchZoomRotate.disable(); if (!still) fly(false) } }));
  if (phone) $('.vmap-c').addEventListener('click', () => { if (!map || box.classList.contains('live')) return; box.classList.add('live'); map.dragPan.enable(); map.touchZoomRotate.enable(); map.touchZoomRotate.disableRotation() });
  new ResizeObserver(() => { const n = home(); if (Math.abs(n.W - C.W) < 1 && Math.abs(n.H - C.H) < 1) return; C = n; if (map) { map.resize(); map.setMinZoom(Math.min(map.getMinZoom(), C.zoom - .35)); if (still) map.jumpTo({ center: C.center, zoom: C.zoom }) } lay() }).observe(box);
  lay();

  // the geography (90 K) and the map library (800 K) are asked for only when the block comes near
  new IntersectionObserver((es, ob) => { if (!es[0].isIntersecting) return; ob.disconnect();
    fetch('img/region.json?v=1').then(r => r.json()).then(j => { data = j; lay(); if (calm) show(); build() }).catch(() => {});
    const l = D.createElement('link'); l.rel = 'stylesheet'; l.href = 'lib/maplibre-gl.css'; D.head.append(l);
    const s = D.createElement('script'); s.src = 'lib/maplibre-gl.js'; s.onload = build; D.body.append(s) }, { rootMargin: '150% 0px' }).observe(box);
})();
