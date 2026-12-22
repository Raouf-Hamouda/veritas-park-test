/* VERITAS, the wheel of pictures (ticket R02). The book draws its website as pictures fanned on an arc (p36); here the arc is a whole dial:
   twelve pictures stand on a circle like the hours, and only the top of the circle shows.
   You turn it by hand, and it has weight: let go and it keeps turning, slows down, and settles on an hour, never between two.
   The picture at 12 o'clock is the chosen one. Click another and the wheel brings it to 12. Click the chosen one and it opens to the full screen.
   Trackpad sideways, the arrow keys and the two round buttons turn it too. Only moves a graphics card does alone: turn, slide, scale. */
(() => {
  const wheel = document.querySelector('.wheel'); if (!wheel) return;
  const sec = wheel.closest('section'), ring = wheel.querySelector('.ring'), cards = [...wheel.querySelectorAll('.card')], N = cards.length, STEP = 360 / N;
  const imgs = cards.map(c => c.querySelector('img')), who = sec.querySelector('.who'), whoName = who.querySelector('b'), whoLine = who.querySelector('span'), names = cards.map(c => c.querySelector('em'));
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, norm = a => ((a + 180) % 360 + 360) % 360 - 180;
  cards.forEach(c => { c.tabIndex = -1 });   // the keyboard has one stop: the wheel itself, turned with the arrow keys

  // a picture is asked for only when the wheel comes near the screen and the picture is one of those that show
  let near = false; const fill = i => { const im = imgs[i]; if (!im.dataset.src) return; if (im.dataset.srcset) im.srcset = im.dataset.srcset; im.src = im.dataset.src; delete im.dataset.src };
  let R = 640, cw = 290, ch = 377, cy = 830, LIM = 100, rot = calm ? 0 : 42, vel = 0, target = 0, mode = 'spring', active = -1, running = false, visible = false, last = 0;
  const RAD = Math.PI / 180, RATIO = 1.3, SPAN = 2 * Math.sin(Math.PI / N) * .88;   // a picture is 1.3 times as high as wide; twelve of them stand round the circle with a little air
  const size = a => 1 - .13 * Math.min(1, Math.abs(a) / STEP);   // the chosen picture is the largest
  const slide = a => 7.2 * Math.tanh(a / STEP * .9);   // depth: the picture slides a little inside its frame. In per cent of its width; it reaches 7.6 beyond the frame on each side, so its edge never shows
  // the foot keeps room for the longest of the twelve names: nothing moves when the name changes
  const glue = t => t.replace(/ (a|the|einem) /, ' $1\u00a0'), probe = who.cloneNode(true); probe.classList.add('probe'); probe.setAttribute('aria-hidden', 'true'); who.after(probe);   // an article stays with its word
  const tall = w => { probe.style.width = w.toFixed(1) + 'px'; let h = 0; for (const c of cards) { probe.children[0].textContent = c.dataset.name; probe.children[1].textContent = glue(c.dataset.line); h = Math.max(h, Math.ceil(parseFloat(getComputedStyle(probe).height))) } return h };
  function measure() {
    const W = wheel.clientWidth, phone = matchMedia('(max-width:820px)').matches;
    // a phone: the size comes from the width, the block takes it. A computer: the chosen picture fills the height it is given; in an upright window the width decides
    // (picture and words share one height there: more lines of words, a smaller picture, a narrower column; three rounds settle it)
    const room = wheel.clientHeight + who.offsetHeight; let foot = 0;
    for (let k = 0; k < 4; k++) { ch = phone ? Math.max(250, Math.min(W * .888, innerHeight * .56, innerHeight - 360)) : Math.max(200, Math.min(room - foot, W * .8, 830)); cw = ch / RATIO; const h = tall(cw); if (h <= foot) break; foot = h }
    who.style.minHeight = foot + 'px'; R = cw / SPAN; cy = (phone ? 0 : (wheel.clientHeight - ch) / 2) + ch / 2 + R;
    sec.style.setProperty('--cw', cw.toFixed(1) + 'px'); sec.style.setProperty('--chh', ch.toFixed(1) + 'px'); sec.style.setProperty('--cy0', cy.toFixed(1) + 'px');
    // from this angle on a picture is out of sight, below the block or past its sides (18 more: the whole wheel leans that much while the block rolls in)
    const H = sec.clientHeight - wheel.offsetTop, out = a => { const s = size(a), c = Math.cos(a * RAD), n = Math.sin(a * RAD), w = cw / 2 * s, h = ch / 2 * s; return R * n - w * c - h * n > W / 2 || cy - R * c - w * n - h * c > H };
    LIM = 30; while (LIM < 100 && !out(LIM)) LIM++; LIM += 18;
    draw();
  }
  const seen = [], order = [];
  function draw() {
    for (let i = 0; i < N; i++) {
      const a = norm(i * STEP + rot), d = Math.abs(a), show = d < LIM, c = cards[i];
      if (near && d < LIM + 10) fill(i);
      if (show !== seen[i]) c.style.visibility = (seen[i] = show) ? 'visible' : 'hidden';
      if (!show) continue;
      c.style.transform = `rotate(${a.toFixed(3)}deg) translateY(${(-R).toFixed(1)}px) scale(${size(a).toFixed(4)})`;
      imgs[i].style.transform = `translateX(${slide(a).toFixed(2)}%)`;
      imgs[i].style.opacity = names[i].style.opacity = (1 - .42 * Math.min(1, d / STEP)).toFixed(3);   // the others step back into the dark
      const z = 9 - Math.round(d / STEP); if (z !== order[i]) c.style.zIndex = order[i] = z;
    }
    const now = ((Math.round(-rot / STEP) % N) + N) % N;
    if (now !== active) { active = now; const c = cards[now]; who.classList.add('swap'); whoName.textContent = c.dataset.name; whoLine.textContent = glue(c.dataset.line);
      requestAnimationFrame(() => requestAnimationFrame(() => who.classList.remove('swap'))); cards.forEach((x, i) => x.setAttribute('aria-current', i === now)) }
  }
  // weight: a spring pulls the wheel to the hour it is heading for
  function frame(t) {
    if (!running) return; const dt = Math.min(.034, (t - last) / 1000 || .016); last = t;
    if (mode === 'spring') { const K = 62, C = 13.2; vel += (-K * (rot - target) - C * vel) * dt; rot += vel * dt; if (Math.abs(rot - target) < .015 && Math.abs(vel) < .4) { rot = target; vel = 0; mode = 'rest' } }
    draw(); if (mode === 'rest' || !visible) { running = false; return } requestAnimationFrame(frame);
  }
  const run = () => { if (!running && visible) { running = true; last = performance.now(); requestAnimationFrame(frame) } };
  const settle = (extra = 0) => { target = Math.round((rot + extra) / STEP) * STEP; mode = 'spring'; run() };
  const turn = steps => { target = Math.round(target / STEP) * STEP - steps * STEP; mode = 'spring'; run() };

  // the hand on the wheel. A mouse grabs it at once. A finger first says what it wants, and the wheel reads it itself instead of leaving the choice to the phone
  // (a phone starts to scroll at the least slant, and the turn was lost): across, even clearly slanted, turns the wheel and the page holds still;
  // up or down scrolls the page and the wheel holds still; a finger that does not move chooses a picture. A touch the phone takes back chooses nothing.
  let drag = null;
  const begin = (x, y, t, el, touch) => { drag = { x, y, rot, moved: 0, turning: !touch, touch, t0: t, trail: [[t, x]], card: el.closest('.card') }; mode = 'drag'; vel = 0 };
  const move = (x, y, t) => { const dx = x - drag.x; drag.moved = Math.max(drag.moved, Math.hypot(dx, y - drag.y)); if (drag.moved > 5) wheel.classList.add('drag');
    rot = drag.rot + dx / R * 180 / Math.PI; drag.trail.push([t, x]); if (drag.trail.length > 6) drag.trail.shift(); running ? 0 : draw() };
  const end = tap => { const d = drag; drag = null; wheel.classList.remove('drag'); if (!d) return;
    if (tap) { mode = 'spring'; if (d.card) { const i = cards.indexOf(d.card), a = norm(i * STEP + rot); if (Math.abs(a) < 1 && i === active) open(i); else { target = rot - a; run() } } else settle(); return }
    if (!d.turning) return settle();   // the page scrolled: the wheel rests on its hour
    const [t0, x0] = d.trail[0], [t1, x1] = d.trail[d.trail.length - 1], v = (x1 - x0) / Math.max(16, t1 - t0);   // pixels per millisecond (a phone can hand over several moves of a quick flick with one time)
    vel = v * 1000 / R * 180 / Math.PI; settle(vel * .23) };
  // a mouse
  wheel.addEventListener('pointerdown', e => { if (e.button || e.pointerType === 'touch') return; begin(e.clientX, e.clientY, e.timeStamp, e.target, false) });
  addEventListener('pointermove', e => { if (!drag || drag.touch || e.pointerType === 'touch') return; move(e.clientX, e.clientY, e.timeStamp); if (drag.moved > 5) { try { wheel.setPointerCapture(e.pointerId) } catch (x) {} } });
  const drop = e => { if (drag && !drag.touch && e.pointerType !== 'touch') end(e.type === 'pointerup' && drag.moved <= 5) };
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  // a finger
  const SLANT = .8;   // across wins as long as the finger goes less than 1.25 times as far up or down as across (about 51 degrees)
  wheel.addEventListener('touchstart', e => { if (e.touches.length > 1) { if (drag && drag.touch) end(false); return } const p = e.touches[0]; begin(p.clientX, p.clientY, e.timeStamp, e.target, true); drag.id = p.identifier }, { passive: true });
  wheel.addEventListener('touchmove', e => { if (!drag || !drag.touch) return; const p = [...e.touches].find(q => q.identifier === drag.id); if (!p) return;
    if (!drag.turning) { const dx = Math.abs(p.clientX - drag.x), dy = Math.abs(p.clientY - drag.y); if (dx + dy < 4) return;
      if (dx < dy * SLANT) return end(false);
      drag.turning = true; drag.x = p.clientX; drag.y = p.clientY; drag.moved = 6 }   // the trail keeps the first touch: a flick so quick that the phone reports it in one move still throws the wheel
    if (e.cancelable) e.preventDefault(); move(p.clientX, p.clientY, e.timeStamp) }, { passive: false });
  wheel.addEventListener('touchend', e => { if (!drag || !drag.touch) return; const tap = !drag.turning && e.timeStamp - drag.t0 < 700; if (tap && e.cancelable) e.preventDefault(); end(tap) });   // no second click after the tap: it used to close the picture it had just opened
  wheel.addEventListener('touchcancel', () => { if (drag && drag.touch) end(false) });
  // two fingers sideways on a trackpad
  let idle = 0;
  wheel.addEventListener('wheel', e => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); mode = 'drag'; rot -= e.deltaX * .055; draw(); clearTimeout(idle); idle = setTimeout(() => settle(), 110) }, { passive: false });
  wheel.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); turn(1) } if (e.key === 'ArrowLeft') { e.preventDefault(); turn(-1) } if ((e.key === 'Enter' || e.key === ' ') && active >= 0) { e.preventDefault(); open(active) } });
  sec.querySelectorAll('[data-turn]').forEach(b => b.addEventListener('click', () => turn(+b.dataset.turn)));
  function open(i) { const c = cards[i]; window.veritasOpen && window.veritasOpen(imgs[i], c.dataset.name, c.dataset.line) }

  new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { near = true; io.disconnect(); draw() } }, { rootMargin: '120% 0px' }).observe(wheel);
  new ResizeObserver(measure).observe(wheel);
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) run() }, { rootMargin: '0px 0px -12% 0px' }).observe(wheel);
  addEventListener('veritas-lang', () => { active = -1; measure() });
  measure(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
})();
