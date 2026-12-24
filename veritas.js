/* on the real address (veritas-park.eu) the forms are sent by the server; anywhere else, or if the server does not answer, they open the visitor's e-mail as before */
(() => { if (!/(^|\.)veritas-park\.eu$/.test(location.hostname)) return; window.veritasSend = true; const born = Date.now(), next = document.querySelector('.nlv-ok .t-body span'); if (next) next.textContent = 'The next newsletter goes to';
  addEventListener('submit', async e => { const f = e.target, a = f.getAttribute('action') || ''; if (!/^mailto:/.test(a) || e.defaultPrevented) return; e.preventDefault(); if (f.dataset.busy) return; f.dataset.busy = 1;
    const say = f.querySelector('.sent'), go = f.querySelector('[type=submit]'), de = document.documentElement.lang === 'de', q = a.slice(7).split('?'), fields = {}; for (const [k, v] of new FormData(f)) if (String(v).trim()) fields[k] = String(v);
    if (go) go.disabled = true; let ok = false;
    try { const r = await fetch('/wp-json/veritas/v1/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ to: q[0], subject: new URLSearchParams(q[1] || '').get('subject') || document.title, page: location.pathname, lang: de ? 'de' : 'en', wait: Date.now() - born, fields }) }); ok = r.ok && (await r.json()).ok === true } catch (x) {}
    if (say) { if (ok) say.textContent = de ? 'Danke. Ihre Nachricht wurde gesendet.' : 'Thank you. Your message has been sent.'; say.hidden = false }
    if (!ok) { if (go) go.disabled = false; delete f.dataset.busy; if (f.isConnected) f.submit(); else location.href = a + (q[1] ? '&' : '?') + 'body=' + encodeURIComponent(Object.entries(fields).map(x => x.join(': ')).join('\n')) } }) })();

/* VERITAS, the script of the website. Small jobs only: the arrival tile, the clock in the logo, the menu,
   the header that follows the ground under it, things arriving once, the arc, the square rows, the floors. */
(() => {
  const D = document, root = D.documentElement, body = D.body, $ = (s, e = D) => e.querySelector(s), $$ = (s, e = D) => [...e.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // the arrival: once per visit, the tile builds its twelve ticks, then the page opens
  const gate = $('.gate'); let seen = false; try { seen = sessionStorage.getItem('v-gate'); sessionStorage.setItem('v-gate', 1) } catch (e) {}
  if (gate) { if (seen || calm) gate.remove(); else { root.classList.add('first'); setTimeout(() => { gate.classList.add('off'); setTimeout(() => gate.remove(), 1000) }, 1200) } }

  // the logo is a clock set to the time in Wittenberge
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: false });
  const now = () => { const p = {}; for (const x of fmt.formatToParts(new Date())) p[x.type] = +x.value; return [(p.hour % 12 + p.minute / 60) * 30, p.minute * 6 + p.second / 10, p.second * 6] };
  const clock = () => { const a = now(); $$('.clock').forEach(svg => $$('.hand', svg).forEach((h, i) => h.setAttribute('transform', `rotate(${a[i]} ${h.getAttribute('x1')} ${h.getAttribute('y1')})`))) };
  clock(); setInterval(() => winding || clock(), 1000); window.veritasTime = now;
  // the clock of the menu bar goes with the page: a screen of scroll is an hour, down is forward, up is backward. When the page rests, each hand goes back to the right time by its short way.
  // One spring without rebound per hand; at rest nothing runs.
  let winding = false; if (!calm) { const hands = $$('.head .clock .hand').map((h, i) => ({ h, i, k: i ? 1 : 1 / 12, x: 0, v: 0, c: `${h.getAttribute('x1')} ${h.getAttribute('y1')}` })); let y0 = scrollY, moved = 0, last = 0;
    const turn = t => { const dt = Math.min(.034, (t - last) / 1000 || .016), dy = scrollY - y0, a = now(); last = t; y0 = scrollY; if (dy) moved = t; const rest = t - moved > 90; let far = 0;
      for (const o of hands) { if (!rest) { const d = dy / innerHeight * 360 * o.k; o.x += d; o.v = o.v * .7 + d / dt * .3 } else { o.x = ((o.x + 180) % 360 + 360) % 360 - 180; o.v = Math.max(-900, Math.min(900, o.v)); o.v += (-42 * o.x - 13 * o.v) * dt; o.x += o.v * dt }
        far = Math.max(far, Math.abs(o.x), Math.abs(o.v) * .1); o.h.setAttribute('transform', `rotate(${(a[o.i] + o.x).toFixed(2)} ${o.c})`) }
      if (rest && far < .3) { winding = false; hands.forEach(o => o.x = o.v = 0); clock() } else requestAnimationFrame(turn) };
    addEventListener('scroll', () => { if (winding || !hands.length || Math.abs(scrollY - y0) < 1) return; winding = true; last = moved = performance.now(); requestAnimationFrame(turn) }, { passive: true }) }

  // the menu
  const btn = $('.menu-btn'), nav = $('.nav');
  const name = () => { const de = root.lang === 'de'; btn.textContent = root.classList.contains('nav-open') ? (de ? 'Schließen' : 'Close') : (de ? 'Menü' : 'Menu') };   // the word on the button, in the language of the page
  btn && addEventListener('veritas-lang', name);
  const behind = $$('main,body>footer');
  const menu = on => { if (on === root.classList.contains('nav-open')) return; const inside = nav.contains(D.activeElement); root.classList.toggle('nav-open', on); btn.setAttribute('aria-expanded', on); name();
    nav.toggleAttribute('inert', !on); behind.forEach(x => x.toggleAttribute('inert', on)); if (on) nav.scrollTop = 0; else if (inside) btn.focus({ preventScroll: true }); if (on) tint.content = '#000000'; else scroll() };   // the phone's own bar is dark while the menu is open, whatever the page under it
  // the panel never stays open where nobody asked for it: the phone is turned and the window has its own bar, or the visitor comes back to this page
  btn && addEventListener('resize', () => { if (innerWidth > 820) menu(false) }); btn && addEventListener('pageshow', e => { if (e.persisted) menu(false) });
  nav && nav.addEventListener('click', e => { const a = e.target.closest('a.sign'); if (a && a.pathname === location.pathname) { e.preventDefault(); menu(false); scrollTo({ top: 0, behavior: 'instant' }) } });   // the sign of the page you are on closes the menu
  btn && btn.addEventListener('click', () => menu(!root.classList.contains('nav-open')));
  nav && nav.addEventListener('touchmove', e => { if (nav.scrollHeight <= nav.clientHeight + 1) e.preventDefault() }, { passive: false });   // the page behind an open menu does not scroll
  addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); if ((e.key === 'g' || e.key === 'G') && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) { body.classList.toggle('grid'); scroll() } });

  // square rows (p36): every block ends on a row of the grid
  const probe = D.createElement('i'); probe.style.cssText = 'position:absolute;visibility:hidden;width:var(--row);height:0'; body.append(probe);
  let row = 100; const blocks = $$('main>section').filter(s => !s.matches('.top2,.call2,.hero,.wheel-sec,.aud,.urb,.meets,.nlb,.comeback,.wall,.region,.e404'));   // the blocks that fill one screen keep the height of the screen
  const snap = () => { row = probe.getBoundingClientRect().width; const all = $$('main>section,footer'), mark = all.find(s => s.getBoundingClientRect().bottom > 80), t0 = mark ? mark.getBoundingClientRect().top : 0;
    for (const s of blocks) { s.style.minHeight = ''; } for (const s of blocks) { const h = s.getBoundingClientRect().height; s.style.minHeight = Math.ceil((h - 1) / (row / 2)) * (row / 2) + 'px' }   /* half rows since 26 Nov 2026: whole rows left empty bands of up to a row at the foot of a block */
    if (mark) { const d = mark.getBoundingClientRect().top - t0; if (Math.abs(d) > 1) scrollBy({ top: d, behavior: 'instant' }) } };   // the block being read never moves when the rows are set again

  const tint = $('meta[name=theme-color]') || D.head.appendChild(Object.assign(D.createElement('meta'), { name: 'theme-color' }));   // the colour a phone gives to its own bars
  // the header takes the ink of the ground under it; a few things follow the scroll
  const head = $('.head'), arc = $('.arc'), bleeds = $$('.bleed');
  // The bar has two states: A, bare and large over the opening picture (the top of a page); B, small on its strip (after a scroll).
  // His words (23 Nov): "state A leads to state A, state B leads to state B". So the state is carried to the next page: a page left in B opens in B, although it opens at its top,
  // and the bar does not jump during the change. Only the scroll changes the state: once the visitor has gone past the first lines, the usual rule is back (A at the very top, B below).
  // (The page itself puts the class on before its first picture: the small script in its head.)
  let held = false; try { held = sessionStorage.getItem('v-bar') === 'b'; sessionStorage.removeItem('v-bar') } catch (e) {}
  addEventListener('pagehide', () => { try { sessionStorage.setItem('v-bar', root.classList.contains('scrolled') ? 'b' : 'a') } catch (e) {} });
  let tick = 0; const scroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; place() }) }, place = () => {
    if (held && scrollY > 30) held = false;
    root.classList.toggle('at-top', scrollY < innerHeight * .6); root.classList.toggle('scrolled', held || scrollY > 30); root.classList.toggle('at-end', scrollY + innerHeight > root.scrollHeight - innerHeight * .6);
    const g = D.elementsFromPoint(innerWidth / 2, head.offsetHeight / 2).find(e => e.dataset && e.dataset.ground); head.classList.toggle('on-dark', !!g && g.dataset.ground === 'dark'); const darkTop = head.classList.contains('on-dark') || root.classList.contains('at-top'); root.classList.toggle('dark-top', darkTop); tint.content = darkTop ? '#000000' : '#ffffff';
    if (arc && !calm) { const r = arc.getBoundingClientRect(), p = (innerHeight - r.top) / (innerHeight + r.height); if (p > -.2 && p < 1.2) arc.style.setProperty('--turn', ((.5 - p) * 26).toFixed(2) + 'deg') }
    if (!calm) for (const b of bleeds) { const r = b.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) b.style.setProperty('--par', ((innerHeight - r.top) / (innerHeight + r.height)).toFixed(3)) }
    if (body.classList.contains('grid')) body.style.setProperty('--gy', -(scrollY % row) + 'px') };
  addEventListener('scroll', scroll, { passive: true }); let wide = innerWidth; addEventListener('resize', () => { if (innerWidth !== wide) { wide = innerWidth; snap() } scroll() });   // the rows change only when the width does (a phone resizes at every slide of its browser bar)
  snap(); place(); (D.fonts ? D.fonts.ready : Promise.resolve()).then(() => { snap(); scroll() }); addEventListener('load', () => { snap(); scroll() });

  // things arrive once; icons draw themselves line after line
  $$('.draw').forEach(svg => $$('path', svg).forEach((p, i) => { p.setAttribute('pathLength', 1); p.style.setProperty('--i', i) }));
  // "lines": a title or a sentence is cut in the lines it has on this screen; each rises out of its own line; then the words are put back as they were written (the change of language needs them whole)
  const whole = new Map(), mend = e => { const k = whole.get(e); if (!k) return; whole.delete(e); clearTimeout(k.t); e.replaceChildren(...k.nodes); e.classList.remove('cut') };
  const cut = e => { const nodes = [...e.childNodes], r = D.createRange(), words = [];
    const walk = n => { if (n.nodeType === 3) { for (const m of n.nodeValue.matchAll(/\S+/g)) { r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const q = r.getClientRects()[0]; if (q) words.push([m[0], q, null]) } } else if (n.nodeName !== 'BR') { if (n.classList.contains('pill')) words.push([n.textContent, n.getBoundingClientRect(), n]); else n.childNodes.forEach(walk) } };
    nodes.forEach(walk); if (!words.length) return false; const lines = []; let foot = -1e9;
    for (const w of words) { if (w[1].top + w[1].height * .5 > foot) { lines.push([]); foot = w[1].bottom } lines[lines.length - 1].push(w); if (!w[2]) foot = Math.max(foot, w[1].bottom) }
    e.replaceChildren(...lines.map((l, i) => { const a = D.createElement('span'), b = a.appendChild(D.createElement('span')); a.className = 'tl'; b.style.setProperty('--i', i); l.forEach((w, k) => { if (k) b.append(' '); b.append(w[2] ? w[2].cloneNode(true) : w[0]) }); return a }));
    whole.set(e, { nodes, t: setTimeout(() => mend(e), 1500 + lines.length * 90 + (parseFloat(getComputedStyle(e).getPropertyValue('--d')) || 0)) }); e.classList.add('cut'); return true };
  addEventListener('veritas-before-lang', () => [...whole.keys()].forEach(mend)); let cw = innerWidth; addEventListener('resize', () => { if (innerWidth !== cw) { cw = innerWidth; [...whole.keys()].forEach(mend) } });
  let run = 0, ry = scrollY, rt = performance.now(); addEventListener('scroll', () => { const t = performance.now(), dt = t - rt; if (dt < 12) return; run = Math.abs(scrollY - ry) / dt; ry = scrollY; rt = t }, { passive: true });   // how fast the page goes, in pixels per millisecond
  const pace = (e, r) => { if (r.bottom < 0) e.classList.add('still'); else if (run > 2.2 && performance.now() - rt < 140) e.classList.add('quick') };
  const LINES = '.t-title,.t-lead,.t-line';
  const show = (e, r) => { if (r) pace(e, r); if (!calm && !e.classList.contains('still') && e.matches(LINES) && !e.classList.contains('in') && cut(e)) { requestAnimationFrame(() => requestAnimationFrame(() => e.classList.add('in'))) } else e.classList.add('in') };
  const came = (es, o) => es.forEach(e => { if (e.isIntersecting) { o.unobserve(e.target); show(e.target, e.boundingClientRect) } });
  const io = new IntersectionObserver(came, { rootMargin: '200000px 0px -8% 0px', threshold: .08 });   // (what the page has jumped over counts as seen)
  const ioTop = new IntersectionObserver(came, { rootMargin: '200000px 0px 0px 0px' });   // the opening of a page shows whole (24 Dec 2026: its button, low on a phone, stayed hidden until one scrolled)
  $$('.reveal,.draw').forEach(e => (e.closest('.top2') ? ioTop : io).observe(e));
  // photographs fade in with a slight lift once they are there; those of one row follow each other from the left. Thin lines draw themselves.
  if (!calm) { const bare = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const f = e.target, im = $('img', f); bare.unobserve(f); pace(f, e.boundingClientRect);
      const go = () => { f.style.setProperty('--d', Math.round(f.getBoundingClientRect().left / innerWidth * 260) + 'ms'); f.classList.add('in'); setTimeout(() => { f.classList.remove('soft', 'in', 'quick', 'still'); f.style.removeProperty('--d') }, 2300) };
      im && !(im.complete && im.naturalWidth) ? Promise.race([im.decode().catch(() => {}), new Promise(r => setTimeout(r, 2500))]).then(go) : go() }), { rootMargin: '200000px 0px 0px 0px', threshold: .1 });
    $$('.mosaic button,.years figure,.pg>.ph,.pg>.photo,.qsec figure').forEach(f => { f.classList.remove('reveal'); f.classList.add('soft'); bare.observe(f) });
    $$('.pg').forEach(p => { p.classList.add('lined'); io.observe(p) }) }
  // "openings": photographs that follow each other by themselves (the pairs of the home page, the opening of About). The next opens as a circle over the one before, as on the opening of the home page.
  const openings = (box, list, from, hold = 6200) => { if (!box || list.length < 2) return; let cur = 0, z = 1, near = false; list[0].classList.add('on');
    const ready = e => Promise.all($$('img', e).concat(e.matches('img') ? [e] : []).map(i => i.complete && i.naturalWidth ? 0 : Promise.race([(i.loading = 'eager', i.decode()).catch(() => {}), new Promise(r => setTimeout(r, 4000))])));
    const next = () => { if (!near || D.hidden) return arm(); const i = (cur + 1) % list.length, e = list[i]; ready(e).then(() => { cur = i; const b = box.getBoundingClientRect(), [x, y] = from(b), R = Math.hypot(Math.max(x, b.width - x), Math.max(y, b.height - y)) + 2;
        e.style.zIndex = ++z; e.classList.add('on'); const a = e.animate(calm ? [{ opacity: 0 }, { opacity: 1 }] : [{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)` }], { duration: calm ? 260 : 1350, easing: calm ? 'ease' : 'cubic-bezier(.77,0,.175,1)' });
        if (!calm) $$('img', e).concat(e.matches('img') ? [e] : []).forEach(m => m.animate([{ scale: 1.14 }, { scale: 1 }], { duration: 8000, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
        a.finished.then(() => list.forEach(o => o !== e && o.classList.remove('on'))).catch(() => {}); dispatchEvent(new CustomEvent('veritas-open', { detail: { box, i } })); arm() }) };
    const arm = () => setTimeout(next, hold); new IntersectionObserver(es => near = es[0].isIntersecting, { threshold: .2 }).observe(box); arm() };
  const mid = (sel, box) => b => { const m = $(sel, box); if (!m) return [b.width / 2, b.height / 2]; const r = m.getBoundingClientRect(); return [r.left + r.width / 2 - b.left, r.top + r.height / 2 - b.top] };
  $$('.meets').forEach(m => openings(m, $$('.pair', m), b => innerWidth > 820 ? [b.width / 2, b.height / 2] : [b.width / 2, b.height / 2]));
  $$('.top2.turn').forEach(m => openings($('.pics', m), $$('.pics img', m), mid('.spin', m)));
  // the poster of About: the tower rises behind the long building once, when half of the block is on the screen
  // the clock wall of About: each clock runs on its own time; the hands turn to the pointer or the finger, the near ones first, and go back to their time when it leaves.
  // Two springs without rebound per clock (angle, speed); nothing runs while the wall is off the screen.
  $$('.wall').forEach(w => { const box = $('.clocks', w); if (!box || calm) return; const num = (e, k) => parseFloat(e.style.getPropertyValue(k)) || 0;
    const cks = $$('.ck', box).map((c, i) => ({ c, i, h: [{ e: $('u', c), t: num(c, '--a'), r: 6, w: 12 }, { e: $('s', c), t: num(c, '--b'), r: .5, w: 6.5 }].map(h => ({ ...h, x: 0, v: 0 })) }));
    let at = null, since = 0, near = false, last = 0, born = 0; const spot = () => cks.forEach(k => { const r = k.c.getBoundingClientRect(); k.px = r.left + r.width / 2; k.py = r.top + r.height / 2 });
    const step = now => { if (!near) return last = 0; const dt = last ? Math.min(.04, (now - last) / 1000) : .016; last = now; born = born || now;
      if (at) spot(); for (const k of cks) { const d = at ? Math.hypot(at[0] - k.px, at[1] - k.py) : 0, aim = at && now - since > d * .55, here = aim ? Math.atan2(at[0] - k.px, k.py - at[1]) * 180 / Math.PI : 0, up = now - born > k.i * 45;
        for (const h of k.h) { h.t += h.r * dt; const g = up ? aim ? here : h.t : 0, t = up ? h.set ? g + 360 * Math.round((h.x - g) / 360) : g : 0, n = 2; if (aim || up && Math.abs(h.x - g) < 1) h.set = true;   // the first time clockwise from twelve, then always the short way round
          for (let s = 0; s < n; s++) { h.v += (-h.w * h.w * (h.x - t) - 2 * h.w * h.v) * dt / n; h.x += h.v * dt / n } h.e.style.transform = `rotate(${h.x.toFixed(2)}deg)` } }
      requestAnimationFrame(step) };
    new IntersectionObserver(es => { const n = es[0].isIntersecting; if (n && !near) { near = true; requestAnimationFrame(step) } near = n }, { threshold: .15 }).observe(w);
    const to = (x, y) => { if (!at) since = performance.now(); at = [x, y] }, off = () => at = null;
    w.addEventListener('pointermove', e => e.pointerType !== 'touch' && to(e.clientX, e.clientY)); w.addEventListener('pointerleave', off);
    w.addEventListener('touchstart', e => to(e.touches[0].clientX, e.touches[0].clientY), { passive: true }); w.addEventListener('touchmove', e => to(e.touches[0].clientX, e.touches[0].clientY), { passive: true }); w.addEventListener('touchend', off); w.addEventListener('touchcancel', off) });
  // the line in the bright hue that runs over a wall sign (see .sbtn in the style file)
  $$('.sbtn .curve').forEach(c => { const g = c.firstElementChild.cloneNode(); g.setAttribute('class', 'go'); c.append(g) });
  D.addEventListener('touchstart', () => {}, { passive: true });   // a phone answers the finger at once (:active)
  // on a phone nothing hovers: the field in the middle of the screen lights up
  if (matchMedia('(hover:none)').matches) { const mid = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('lit-on', e.isIntersecting)), { rootMargin: '-50% 0px -50% 0px' }); $$('.fld').forEach(f => mid.observe(f)) }

  // the building, floor by floor
  $$('.floors').forEach(list => { if (list.closest('.stack')) return;   // the stacked plans have their own script (floors.js)
    const imgs = $$('.plan img', list.closest('section')), bs = $$('button', list);
    const pick = i => { bs.forEach((b, k) => b.setAttribute('aria-selected', k === i)); imgs.forEach((m, k) => m.classList.toggle('on', k === i)) };
    bs.forEach((b, i) => { b.addEventListener('click', () => pick(i)); b.addEventListener('mouseenter', () => pick(i)) });
    const fromLink = () => { const m = /^#floor-(\d)$/.exec(location.hash); if (m) { pick(+m[1]); setTimeout(() => list.closest('section').scrollIntoView({ behavior: 'smooth' }), 350) } }; fromLink(); addEventListener('hashchange', fromLink) });   // a floor chosen on the 3D model opens its plan here

  // the pill is a little magnetic under the pointer (a mouse only)
  if (matchMedia('(hover:hover)').matches && !calm) $$('.btn').forEach(b => { b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * .18).toFixed(1) + 'px'); b.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * .28).toFixed(1) + 'px') }); b.addEventListener('pointerleave', () => { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px') }) });

  // a picture opens to the full screen from where it stands, and goes back to its place (the wheel and the gallery use it)
  window.veritasOpen = (img, title = '', line = '') => {
    const frame = img.closest('.card') || img.parentElement, nw = img.naturalWidth || 3, nh = img.naturalHeight || 2, m = innerWidth < 820 ? 14 : 56;
    const k = Math.min((innerWidth - 2 * m) / nw, (innerHeight - 2 * m) / nh), tw = nw * k, th = nh * k, tx = (innerWidth - tw) / 2, ty = (innerHeight - th) / 2;
    // where the picture stands now, said in the terms of the big picture: a scale, a place, and the part of it that its frame lets through (the picture moves in its frame with the scroll)
    const stand = () => { const r = frame.getBoundingClientRect(), q = img.getBoundingClientRect(), s = Math.max(q.width / tw, q.height / th), x = q.left + q.width / 2 - tw * s / 2, y = q.top + q.height / 2 - th * s / 2, c = v => Math.max(0, v / s).toFixed(2) + 'px';
      return { transform: `translate(${x}px,${y}px) scale(${s})`, clipPath: `inset(${c(r.top - y)} ${c(x + tw * s - r.right)} ${c(y + th * s - r.bottom)} ${c(r.left - x)})` } };
    const from = stand(), to = { transform: `translate(${tx}px,${ty}px) scale(1)`, clipPath: 'inset(0px 0px 0px 0px)' };
    const box = D.createElement('figure'); box.className = 'lb'; box.innerHTML = `<figcaption><b></b><span></span></figcaption><button class="round" aria-label="Close"><svg class="ico" viewBox="0 0 100 100"><path d="M12.5 12.5L87.5 87.5"/><path d="M87.5 12.5L12.5 87.5"/></svg></button>`; box.prepend(Object.assign(new Image(), { alt: "" }));
    const big = box.firstChild; big.src = (innerWidth * (devicePixelRatio || 1) > 1300 && img.getAttribute('src')) || img.currentSrc || img.src;   // on a large screen the full-screen picture is the large file
    big.style.width = tw + 'px'; big.style.height = th + 'px'; big.style.transition = 'none'; Object.assign(big.style, from);
    box.querySelector('b').textContent = title; box.querySelector('span').textContent = line; body.append(box); body.classList.add('lb-open'); img.style.visibility = 'hidden';
    const spring = 'transform .7s cubic-bezier(.19,1,.22,1),clip-path .7s cubic-bezier(.19,1,.22,1)';
    requestAnimationFrame(() => requestAnimationFrame(() => { big.style.transition = calm ? 'none' : spring; Object.assign(big.style, to); box.classList.add('on') }));
    // closing: the picture goes back to where its place is NOW (the page or the wheel may have moved), quicker than it came, and its place shows again the moment it lands
    let shut = false; const close = () => { if (shut) return; shut = true; removeEventListener('keydown', key); removeEventListener('scroll', moved); box.classList.remove('on'); body.classList.remove('lb-open');
      const end = () => { img.style.visibility = ''; box.remove() }; if (calm) return end();
      big.style.transition = 'transform .48s cubic-bezier(.3,.7,.2,1),clip-path .48s cubic-bezier(.3,.7,.2,1)'; Object.assign(big.style, stand());
      let done = false; const fin = () => { if (done) return; done = true; end() }; big.addEventListener('transitionend', fin, { once: true }); setTimeout(fin, 560) };
    const y0 = scrollY, moved = () => { if (Math.abs(scrollY - y0) > 60) close() };   // a real scroll closes it, not the last drift of a trackpad
    const key = e => { if (e.key === 'Escape') close() }; addEventListener('keydown', key); box.addEventListener('click', close); addEventListener('scroll', moved, { passive: true });
  };
  $$('.mosaic button').forEach(b => b.addEventListener('click', () => window.veritasOpen(b.querySelector('img'), b.dataset.name || '')));

  // "What can we offer you": the row under the pointer or the focus shows its picture, its sentence and its button on the left. A finger on a large screen chooses first, then follows the link.
  $$('.aud-g').forEach(g => { const rows = $$('.aud-r', g); let cur = 0, z = 1;
    const go = i => { if (i === cur) return; cur = i; const p = $('img', rows[i]); rows.forEach((r, k) => r.classList.toggle('on', k === i)); if (getComputedStyle(p).position !== 'absolute') { rows.forEach((r, k) => $('img', r).classList.toggle('up', k === i)); return }
      p.loading = 'eager'; (p.complete ? Promise.resolve() : p.decode().catch(() => {})).then(() => { if (cur !== i) return; p.style.setProperty('--z', ++z); p.classList.add('up'); const b = p.getBoundingClientRect(), r = rows[i].getBoundingClientRect(), y = Math.min(b.height, Math.max(0, r.top + r.height / 2 - b.top));
        const a = p.animate(calm ? [{ opacity: 0 }, { opacity: 1 }] : [{ clipPath: `circle(0px at ${b.width}px ${y}px)` }, { clipPath: `circle(${Math.hypot(b.width, b.height) + 2}px at ${b.width}px ${y}px)` }], { duration: calm ? 200 : 800, easing: 'cubic-bezier(.23,1,.32,1)' });
        a.finished.then(() => { if (cur !== i) return; z = 1; rows.forEach((o, k) => { const q = $('img', o); q.style.setProperty('--z', k === i ? 1 : 0); if (k !== i) q.classList.remove('up') }) }).catch(() => {}) }) };
    rows.forEach((r, i) => { r.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') go(i) }); r.addEventListener('focus', () => { if (r.matches(':focus-visible')) go(i) });
      r.addEventListener('click', e => { if (i !== cur && innerWidth > 820 && matchMedia('(hover:none)').matches) { e.preventDefault(); go(i) } }) }) });

  // a window over the page (the pictures of the town): opens from its button, closes with its cross, with Escape or with a click beside the pictures
  $$('[data-open]').forEach(b => { const d = D.getElementById(b.dataset.open); if (!d || !d.showModal) return; b.addEventListener('click', () => { d.showModal(); d.scrollTop = 0; body.classList.add('lb-open'); D.documentElement.style.overflow = 'hidden' });
    d.addEventListener('close', () => { body.classList.remove('lb-open'); D.documentElement.style.overflow = '' }); d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-shut]')) d.close() }) });

  // the line of news is pulled sideways with the mouse, like with a finger; two round buttons move it by one news
  $$('.strip').forEach(st => { let d = null; const one = () => st.querySelector('article').getBoundingClientRect().width + parseFloat(getComputedStyle(st).columnGap || 0);
    st.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; d = { x: e.clientX, left: st.scrollLeft, moved: 0 } });
    addEventListener('pointermove', e => { if (!d) return; const dx = e.clientX - d.x; d.moved = Math.max(d.moved, Math.abs(dx)); if (d.moved > 4) st.classList.add('drag'); st.scrollLeft = d.left - dx });
    addEventListener('pointerup', () => { if (!d) return; const moved = d.moved; d = null; if (moved > 4) { st.addEventListener('click', e => { e.preventDefault(); e.stopPropagation() }, { once: true, capture: true }); const to = Math.round(st.scrollLeft / one()) * one(); st.scrollTo({ left: to, behavior: 'smooth' }); setTimeout(() => st.classList.remove('drag'), 450) } });
    st.parentNode.querySelectorAll('[data-move]').forEach(b => b.addEventListener('click', () => st.scrollBy({ left: +b.dataset.move * one(), behavior: 'smooth' }))) });

  // a pill that is a button catches a little light where the pointer is
  $$('a.pill').forEach(p => p.addEventListener('pointermove', e => { const r = p.getBoundingClientRect(); p.style.setProperty('--px', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); p.style.setProperty('--py', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%') }));

  // "others, please specify" shows its line only when picked
  $$('[data-if]').forEach(el => { const [name, val] = el.dataset.if.split('='); const sync = () => { const c = $(`[name="${name}"]:checked`); el.hidden = !(c && c.value === val) }; $$(`[name="${name}"]`).forEach(i => i.addEventListener('change', sync)); sync() });

  // a long sentence is set smaller than a short one, in both languages
  // a word written with a hyphen (co-create) is never cut at its hyphen
  // a word with a hyphen and a number with its unit stay on one line (addresses are left alone, so that they can be copied)
  const joined = () => { const w = D.createTreeWalker($('main'), NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const s = n.nodeValue; if (/@|\w\.(de|eu|com|net|photography)\b/.test(s) || !/\S-\S|\s-\S|\d (%|€|m²|ha|sqm|h)|(Mio\.|[Mm]illion(en)?) €/.test(s) || !n.parentElement.closest('h1,h2,h3,p,blockquote,button,li,label,legend,.nl-c')) continue;
    const v = s.replace(/([^\s\u2060])-(?=[^\s\u2060])/g, '$1-\u2060').replace(/(\s)-(?=[^\s\u2060])/g, '$1-\u2060').replace(/(\d) (?=(%|€|m²|ha\b|sqm\b|h\b))/g, '$1\u00a0').replace(/(Mio\.|[Mm]illion(?:en)?) (?=€)/g, '$1\u00a0'); if (v !== s) n.nodeValue = v }
    // the last word of a paragraph never stands alone on its line
    $$('main p, main li, main figcaption, main blockquote').forEach(e => { let t = e.lastChild; while (t && (t.nodeType !== 3 || !t.nodeValue.trim())) t = t.nodeType === 1 && t.lastChild ? t.lastChild : t.previousSibling;
      if (!t || e.textContent.trim().split(/\s+/).length < 6) return; const v = t.nodeValue.replace(/(\S+) (\S+)(\s*)$/, (m, a, b, z) => a.length + b.length < 22 ? a + '\u00a0' + b + z : m); if (v !== t.nodeValue) t.nodeValue = v }) };
  // a title keeps the one size of the site; only a word longer than its column (German has a few on a phone) makes it as much smaller as it needs
  const fit1 = e => { if (e.classList.contains('cut')) return; e.style.fontSize = ''; const w = e.clientWidth; if (w && e.scrollWidth > w + 1) e.style.fontSize = Math.floor(parseFloat(getComputedStyle(e).fontSize) * w / e.scrollWidth * 10) / 10 + 'px' };
  // the round sign of an opening, on a phone: where the words come up to it, it takes the room that is left above them, and leaves when that is too little (24 Dec 2026: it ran into the name on short phones)
  const sit = () => $$('.top2 .spin').forEach(m => { m.style.width = m.style.top = m.style.display = ''; const t = m.parentElement.querySelector('.t-brush'); if (innerWidth > 820 || !t) return;
    const low = t.offsetParent.offsetTop + t.offsetTop - 16, full = m.offsetWidth; if (m.offsetTop + full / 2 <= low) return; const w = Math.min(full, low - 84); if (w < 96) m.style.display = 'none'; else { m.style.width = w + 'px'; m.style.top = low - w / 2 + 'px' } });
  const fit = () => { joined(); $$('.t-title,.top2 h1,.top2 .t-brush').forEach(fit1); sit() };
  fit(); snap(); addEventListener('veritas-lang', () => { fit(); snap(); scroll() }); (D.fonts ? D.fonts.ready : Promise.resolve()).then(fit); let fw = innerWidth; addEventListener('resize', () => { if (innerWidth !== fw) { fw = innerWidth; fit() } });

  // the next page opens as a circle out of the word that was pressed: its place is handed on (read by the small script in the head of each page, used by @view-transition in the style file)
  addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href]'); if (!a || !e.isTrusted) return; const r = a.getBoundingClientRect(), k = e.clientX || e.clientY; try { sessionStorage.setItem('v-from', [k ? e.clientX : r.left + r.width / 2, k ? e.clientY : r.top + r.height / 2].map(Math.round).join()) } catch (x) {} }, true);
  addEventListener('pageshow', () => body.classList.remove('leaving'));

  // a form tells its dial how far it is: the share of its questions that have an answer
  $$('.form').forEach(form => { const tell = () => { const names = [...new Set($$('input,textarea', form).filter(i => !i.closest('[hidden]')).map(i => i.name))];
      const done = names.filter(n => { const els = $$('input,textarea', form).filter(i => i.name === n); return els[0].type === 'radio' ? els.some(x => x.checked) : els[0].value.trim() });
      dispatchEvent(new CustomEvent('veritas-progress', { detail: names.length ? done.length / names.length : 0 })) };
    form.addEventListener('input', tell); form.addEventListener('change', tell); addEventListener('load', tell);
    form.addEventListener('submit', () => { const s = $('.sent', form); s && !window.veritasSend && setTimeout(() => s.hidden = false, 400) }) });   // the answers leave by the visitor's e-mail: say so

  // a picture that arrives late changes the height of its block: the square rows are set again
  let late = 0;
  // a block that grows past its rows after the first setting (a font or a logo that arrives late) is set on the rows again
  if (window.ResizeObserver) { const ro = new ResizeObserver(() => { clearTimeout(late); late = setTimeout(() => { snap(); scroll() }, 120) }); blocks.forEach(b => ro.observe(b)) }
  D.addEventListener('load', e => { if (e.target.tagName === 'IMG' && !e.target.closest('.fl-ui,.lb,.hero,.wheel,.col-pic,.top2,.call2,.bleed')) { clearTimeout(late); late = setTimeout(() => { snap(); scroll() }, 120) } }, true);

  addEventListener('pageshow', e => { if (e.persisted) held = false; scroll() }); D.addEventListener('visibilitychange', scroll);   // the ink of the menu bar is set again whenever the page is shown
  // the next page is fetched as soon as the pointer comes near its link, so that it is there at once; and its first picture is fetched ahead
  if (HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) { const sp = D.createElement('script'); sp.type = 'speculationrules'; sp.textContent = JSON.stringify({ prefetch: [{ where: { selector_matches: '.bar a, .nav a.sign, a.sbtn:not([href*=":"]):not([href^="#"])' }, eagerness: 'moderate' }] }); D.head.append(sp) }
  const small = innerWidth * (devicePixelRatio || 1) <= 1300, slow = navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ''));   // a phone takes the phone-size copies (img/place/m); a visitor who saves data takes none in advance
  if (!slow) addEventListener('load', () => setTimeout(() => ['b7_140', 'aerial_0', 'b4roof_038', 'b13_132', 'epp_9195'].forEach(n => { new Image().src = `img/place/${small ? 'm/' : ''}${n}.jpg` }), 2500));
})();

/* the newsletter card: comes up once per visitor, after a while on the site or once half a page is read; closed by the cross, Escape or a click beside it */
(() => {
  const D = document; let seen = null; try { seen = localStorage.getItem('v-news') } catch (e) {}
  const box = (v, sub) => `<label class="nl-c${sub ? ' sub' : ''}"><input type="checkbox" name="Interests" value="${v}" checked><i aria-hidden="true"></i><span>${v}</span></label>`;
  const el = D.createElement('div'); el.className = 'nl'; el.hidden = true;
  el.innerHTML = `<form class="nl-card" action="mailto:info@veritas-park.eu?subject=Newsletter" method="post" enctype="text/plain" role="dialog" aria-modal="true" aria-labelledby="nl-t">
    <button type="button" class="nl-x" aria-label="Close"><svg class="ico" viewBox="0 0 100 100"><path d="M12.5 12.5L87.5 87.5"/><path d="M87.5 12.5L12.5 87.5"/></svg></button>
    <div class="nl-side dark end"><div class="nl-logo" aria-hidden="true"><i class="mk"></i></div><div class="nl-head"><b id="nl-t">Be the first to know</b><span>Subscribe to receive our newsletter on the place, its spaces, events and more</span></div></div>
    <div class="nl-main">
    <fieldset class="nl-pick"><legend>I am interested in</legend>${box('News from VERITAS')}${box('Events and Club')}${box('Spaces to rent')}${['Offices and Co-working', 'Work Spaces', 'Conference Hall', 'Light Industry'].map(v => box(v, 1)).join('')}${box('Invest')}</fieldset>
    <div class="nl-send"><label class="nl-mail"><span>E-Mail *</span><input type="email" name="E-Mail" required autocomplete="email"></label>
      <button class="sbtn nl-go" type="submit"><span>Sign up</span><svg class="curve" viewBox="0 0 100 100" aria-hidden="true"><path pathLength="1" d="M100 96.4A96.4 96.4 0 0 1 3.6 0"/></svg></button>
      <p>You can withdraw your consent at any time with the unsubscribe link in each newsletter</p><a href="privacy">Privacy Policy</a></div></div></form>`;
  D.body.append(el);
  const all = [...el.querySelectorAll('input[type=checkbox]')], parent = all[2], kids = all.slice(3, 7);
  parent.addEventListener('change', () => kids.forEach(k => k.checked = parent.checked)); kids.forEach(k => k.addEventListener('change', () => parent.checked = kids.some(x => x.checked)));
  const done = () => { try { localStorage.setItem('v-news', '1') } catch (e) {} };
  const close = () => { el.classList.remove('on'); D.removeEventListener('keydown', key); done(); setTimeout(() => el.hidden = true, 500) };
  const key = e => { if (e.key === 'Escape') close() };
  el.querySelector('.nl-x').addEventListener('click', close); el.addEventListener('click', e => { if (e.target === el) close() });
  el.querySelector('form').addEventListener('submit', () => { done(); setTimeout(close, 300) });
  const ask = /[?&]newsletter\b/.test(location.search);   // ?newsletter shows the card at once (to look at it)
  // a sign of a page can open the card too (data-newsletter)
  const open = () => { el.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on'))); D.addEventListener('keydown', key) };
  D.querySelectorAll('[data-newsletter]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); open() }));
  if (seen && !ask) return;
  let shown = false; const show = () => { if (shown) return; const b = D.body; if (b.classList.contains('lb-open') || D.documentElement.classList.contains('nav-open') || D.querySelector('.lb')) { setTimeout(show, 4000); return }
    shown = true; removeEventListener('scroll', half); el.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on'))); D.addEventListener('keydown', key) };
  const half = () => { if (scrollY > (D.documentElement.scrollHeight - innerHeight) * .5) show() };
  addEventListener('scroll', half, { passive: true }); setTimeout(show, ask ? 600 : 25000);
})();

/* the language switch keeps its plain look (EN | DE); the line between them is one tick of the logo and moves like a clock hand: it leans toward the language chosen, with a small spring. A click on it changes language. */
(() => {
  document.querySelectorAll('.lang').forEach(l => { const [en, de] = l.querySelectorAll('[data-lang]'); if (!en || !de || l.querySelector('.lang-tick')) return;
    const t = document.createElement('button'); t.type = 'button'; t.className = 'lang-tick'; t.setAttribute('aria-label', 'EN / DE'); t.innerHTML = '<i></i>';
    t.addEventListener('click', () => (document.documentElement.lang === 'de' ? en : de).click()); en.after(t) });
})();

/* past the page end (a phone's bottom bar, an overscroll) the colour is the one at the foot of the page, in its own hue */
(() => { const f = document.querySelector('.footer'); if (!f) return; const h = getComputedStyle(f).getPropertyValue('--h-dark').trim() || '#421616';
  const hex = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h), rgb = /(\d+)\D+(\d+)\D+(\d+)/.exec(h), c = hex ? hex.slice(1).map(x => parseInt(x, 16)) : rgb ? rgb.slice(1).map(Number) : null;
  if (c) document.documentElement.style.backgroundColor = `rgb(${c.map(v => Math.round(v * .62)).join(',')})` })();

/* the newsletter written into a page (.nlb): the dial of twelve ticks. One tick lights for each letter typed; a complete address lights the twelve
   and turns the dial one hour; sending turns it once round. */
(() => { const sec = document.querySelector('.nlb'); if (!sec) return;
  const dial = sec.querySelector('.dial'), ticks = [...dial.querySelectorAll('line')], mail = sec.querySelector('input[type=email]'), form = sec.querySelector('form');
  new IntersectionObserver((es, io) => es.forEach(e => { if (e.isIntersecting) { dial.classList.add('in'); io.disconnect() } }), { threshold: .3 }).observe(dial);
  const read = () => { const n = Math.min(12, mail.value.length), ok = /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(mail.value.trim()); ticks.forEach((t, k) => t.classList.toggle('on', ok || k < n)); dial.classList.toggle('ok', ok); dial.classList.remove('sent') };
  mail.addEventListener('input', read); form.addEventListener('submit', () => dial.classList.add('sent')); })();

/* the newsletter of a page (.nlv): after signing up the fields step back and the thanks come with the symbol drawing itself.
   The sign-up leaves by the visitor's own e-mail (mailto), like the card; the client's newsletter service is to be connected here. */
(() => { const form = document.querySelector('.nlv form'); if (!form) return; const ok = form.querySelector('.nlv-ok'), mail = form.querySelector('input[type=email]');
  form.addEventListener('submit', e => { if (form.classList.contains('done')) return e.preventDefault();
    ok.querySelector('b').textContent = mail.value.trim(); form.style.minHeight = Math.max(form.offsetHeight, 300) + 'px'; form.classList.add('done'); mail.blur();
    setTimeout(() => { ok.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => ok.classList.add('go'))) }, 380) }); })();


/* a link to a section lands on it: the glide over a long page can be cut halfway by the browser, so the place is checked when the movement ends, unless the visitor has taken over */
(() => {
  let to = null, tries = 0, t = 0; const stop = () => { to = null; clearTimeout(t) }; for (const e of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(e, stop, { passive: true });
  const off = () => to.getBoundingClientRect().top - (parseFloat(getComputedStyle(to).scrollMarginTop) || 0), end = () => scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const look = () => { if (!to) return; if (Math.abs(off()) < 3 || (off() > 0 && end()) || ++tries > 4) return stop(); to.scrollIntoView({ behavior: 'instant', block: 'start' }); t = setTimeout(look, 350) };
  const go = hash => { const e = hash.length > 1 && !/^#floor-/.test(hash) && document.getElementById(decodeURIComponent(hash.slice(1))); if (!e || e.tagName === 'DIALOG') return; to = e; tries = 0; clearTimeout(t); t = setTimeout(look, 1100) };
  addEventListener('scroll', () => { if (to) { clearTimeout(t); t = setTimeout(look, 180) } }, { passive: true });
  document.addEventListener('click', e => { const a = e.target.closest('a[href*="#"]'); if (a && a.pathname === location.pathname && a.hash) go(a.hash) });
  if (location.hash) { const first = () => { go(location.hash); if (to) { to.scrollIntoView({ behavior: 'instant', block: 'start' }) } }; document.readyState === 'complete' ? first() : addEventListener('load', first) }
})();
