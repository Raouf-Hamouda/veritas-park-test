/* VERITAS, the opening of the home page.
   Twelve full pictures of the place, one per vocation. The next one opens as a circle out of the twelve-tick clock and grows over the one before it,
   so two photographs are never mixed (22 Dec 2026: the cross-fade showed the tower, the pine and a ceiling through each other for more than a second).
   A finger or the mouse opens it too: pull sideways and the circle grows from the point you hold, its rim under the finger; let go and it finishes at your speed, or closes again.
   It runs alone and never waits: a new choice opens over the one still on its way. It rests while the opening is off the screen or the tab is hidden.
   A picture is shown only once it is loaded, so the opening never changes to an empty screen. */
(() => {
  const hero = document.querySelector('.hero'); if (!hero) return;
  const figs = [...hero.querySelectorAll('.hero-pics figure')], n = figs.length, place = hero.querySelector('.place'), name = place.querySelector('.txt b u'), line = place.querySelector('.txt span u');
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, HOLD = calm ? 7000 : 6200;   // with Reduce Motion on (often on an iPhone) the pictures still change, as a short fade
  let cur = 0, timer = 0, ask = 0, inView = true, z = 1;

  // the symbol of the brand stands beside the name: twelve ticks, one per picture. At each new picture its tick comes out of the tick before it, turns one hour and grows to its length;
  // back at the first picture the whole symbol is built again. A tick chooses its picture. (Needs symbol.js; without it the opening runs the same, with no symbol.)
  const svg = hero.querySelector('svg[data-dial]'), sym = svg && window.veritasSymbol ? window.veritasSymbol(svg) : null, hits = [];
  if (sym) { const pt = a => `${(40 * Math.sin(a * Math.PI / 180)).toFixed(2)} ${(-40 * Math.cos(a * Math.PI / 180)).toFixed(2)}`;
    figs.forEach((f, i) => { const h = document.createElementNS('http://www.w3.org/2000/svg', 'path'); h.setAttribute('class', 'hit'); h.setAttribute('d', `M0 0L${pt(i * 30 - 15)}A40 40 0 0 1 ${pt(i * 30 + 15)}Z`); h.setAttribute('role', 'button'); h.setAttribute('tabindex', 0); h.setAttribute('aria-label', f.dataset.name);
      h.addEventListener('click', () => go(i)); h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(i) } }); svg.appendChild(h); hits.push(h) }) }
  const mark = i => { if (!sym) return; sym.ticks.forEach((t, k) => { t.classList.toggle('now', k === i); t.classList.toggle('past', k < i) }); hits.forEach((h, k) => h.setAttribute('aria-current', k === i)) };

  function label(i, first) {
    const f = figs[i]; if (!first) place.classList.add('swap'); name.textContent = f.dataset.name; line.textContent = f.dataset.line;
    requestAnimationFrame(() => requestAnimationFrame(() => place.classList.remove('swap')));
  }
  const pic = i => figs[(i % n + n) % n].querySelector('img');
  const loaded = img => { if (img.dataset.src) { if (img.dataset.srcset) img.srcset = img.dataset.srcset; img.src = img.dataset.src; delete img.dataset.src }   // a picture is only asked for when its turn comes
    if (img.complete && img.naturalWidth) return Promise.resolve(); return Promise.race([img.decode().catch(() => {}), new Promise(r => setTimeout(r, 4000))]) };
  const arm = () => { clearTimeout(timer); timer = setTimeout(() => inView && !document.hidden && !pull ? go(cur + 1) : arm(), HOLD) };

  // ---- the circle
  const OUT = 'cubic-bezier(.23,1,.32,1)', INOUT = 'cubic-bezier(.77,0,.175,1)';
  const pics = hero.querySelector('.hero-pics'), dial = () => { const h = pics.getBoundingClientRect(), r = (svg || place).getBoundingClientRect(); return [r.left + r.width / 2 - h.left, r.top + r.height / 2 - h.top] };
  const reach = (x, y) => Math.hypot(Math.max(x, hero.clientWidth - x), Math.max(y, hero.clientHeight - y)) + 2;   // as far as the farthest corner
  const ring = (r, x, y) => `circle(${r.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
  // the photograph settles as it is uncovered, then goes on drifting so slowly that it only just moves
  const settle = (i, x, y, from) => { const im = pic(i); im.getAnimations().forEach(a => a.cancel()); im.style.transformOrigin = `${x}px ${y}px`; if (!calm) im.animate([{ transform: `scale(${from})` }, { transform: 'scale(1)' }], { duration: 8500, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' }) };
  const raise = i => { const f = figs[i]; f.style.zIndex = ++z; f.classList.add('on') };
  const below = f => figs.forEach(o => { if (o !== f && +o.style.zIndex < +f.style.zIndex) { o.classList.remove('on'); o.style.clipPath = '' } });   // once a picture covers the screen, those under it are put away
  // the picture i becomes the chosen one: its circle goes from r0 to the whole screen
  function open(i, x, y, r0 = 0, ms = 1250, ease = INOUT) {
    const f = figs[i]; cur = i; label(i); mark(i); if (sym) i === 0 ? sym.build(.045, .3, 0) : sym.step(i); arm(); loaded(pic(i + 1));
    const a = f.animate(calm ? [{ opacity: 0 }, { opacity: 1 }] : [{ clipPath: ring(r0, x, y) }, { clipPath: ring(reach(x, y), x, y) }], { duration: calm ? 260 : ms, easing: calm ? 'ease' : ease, fill: 'backwards' });
    f.style.clipPath = ''; a.finished.then(() => below(f)).catch(() => {});
  }
  function go(i, quick) {
    i = (i % n + n) % n; if (i === cur) return; const mine = ++ask; clearTimeout(timer);
    loaded(pic(i)).then(() => { if (mine !== ask) return; const [x, y] = dial(); figs[i].getAnimations().forEach(a => a.cancel()); raise(i); settle(i, x, y, 1.16); open(i, x, y, 0, quick ? 760 : 1250) });
  }
  addEventListener('keydown', e => { if (!inView || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || document.documentElement.classList.contains('nav-open') || scrollY > innerHeight * .5) return; if (e.key === 'ArrowRight') go(cur + 1, true); if (e.key === 'ArrowLeft') go(cur - 1, true) });

  // ---- the hand: to the left the next picture, to the right the one before
  let pull = null;
  hero.addEventListener('pointerdown', e => { if (e.button || pull || e.target.closest('a,button,.dial')) return; pull = { id: e.pointerId, x: e.clientX, y: e.clientY, dir: 0, r: 0, trail: [[e.timeStamp, 0]] } });
  const drag = e => { if (!pull || e.pointerId !== pull.id) return; const dx = e.clientX - pull.x, dy = e.clientY - pull.y;
    if (!pull.dir) { if (Math.hypot(dx, dy) < 9) return; if (Math.abs(dx) < Math.abs(dy) * 1.15) { pull = null; return }   // up or down: the page scrolls, the picture holds still
      const dir = dx < 0 ? 1 : -1, i = ((cur + dir) % n + n) % n, im = pic(i), h = pics.getBoundingClientRect(); loaded(im);
      pull.dir = dir; pull.i = i; pull.cx = e.clientX - h.left; pull.cy = e.clientY - h.top; pull.x = e.clientX; pull.ok = im.complete && im.naturalWidth > 0; clearTimeout(timer); ask++;
      try { hero.setPointerCapture(e.pointerId) } catch (x) {} hero.classList.add('pulled');
      if (pull.ok && !calm) { figs[i].getAnimations().forEach(a => a.cancel()); figs[i].style.clipPath = ring(0, pull.cx, pull.cy); raise(i); settle(i, pull.cx, pull.cy, 1.12) } return }
    pull.r = Math.max(0, -(e.clientX - pull.x) * pull.dir); pull.trail.push([e.timeStamp, pull.r]); if (pull.trail.length > 6) pull.trail.shift();
    if (pull.ok && !calm) figs[pull.i].style.clipPath = ring(pull.r, pull.cx, pull.cy) };
  const drop = e => { if (!pull || e.pointerId !== pull.id) return; const p = pull; pull = null; hero.classList.remove('pulled'); if (!p.dir) return;
    const [t0, r0] = p.trail[0], [t1, r1] = p.trail[p.trail.length - 1], v = (r1 - r0) / Math.max(16, t1 - t0), far = p.r + v * 99;   // where the gesture was going, not only where it stopped
    const yes = e.type === 'pointerup' && v > -.15 && far > Math.min(hero.clientWidth * .2, 150);
    if (!p.ok || calm) { yes ? go(p.i) : arm(); return }
    if (yes) { const way = reach(p.cx, p.cy) - p.r; return open(p.i, p.cx, p.cy, p.r, Math.min(980, Math.max(520, 4.35 * way / Math.max(v, .01))), OUT) }   // it leaves at the speed of the hand
    const f = figs[p.i], a = f.animate([{ clipPath: ring(p.r, p.cx, p.cy) }, { clipPath: ring(0, p.cx, p.cy) }], { duration: 300, easing: OUT, fill: 'forwards' }); a.finished.then(() => { f.classList.remove('on'); f.style.clipPath = ''; a.cancel() }).catch(() => {}); arm() };
  addEventListener('pointermove', drag); addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  hero.addEventListener('dragstart', e => e.preventDefault());

  new IntersectionObserver(es => inView = es[0].isIntersecting, { threshold: .25 }).observe(hero);
  addEventListener('veritas-lang', () => label(cur, true));
  figs[0].style.zIndex = z; label(0, true); arm(); settle(0, hero.clientWidth * .7, hero.clientHeight * .4, 1.1);
  mark(0); if (sym && !calm) { sym.all(0); setTimeout(() => sym.build(.11, .42, 0), document.querySelector('.gate') ? 1500 : 250) }   // on arrival the symbol builds itself once, after the arrival screen has left
  const second = () => setTimeout(() => { loaded(pic(1)); loaded(pic(-1)) }, 600); document.readyState === 'complete' ? second() : addEventListener('load', second);   // its two neighbours come once the page itself has arrived
})();
