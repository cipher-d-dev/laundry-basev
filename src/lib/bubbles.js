/* Hero bubbles: lit soap film, light physics, realistic pops, and a chip that springs out of each pop. */
import { el } from "./motion.js";

export function initBubbles(hero, cvs, reduce) {
  const ctx = cvs.getContext("2d");
  const live = !reduce;
  const SV = p => '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' + p + '</svg>';
  const PI = {
    polo: SV('<path d="M8 3 3 6l2 4 2-1v12h10V9l2 1 2-4-5-3c-.6 1.7-2 2.6-4 2.6S8.6 4.7 8 3Z"/>'),
    sock: SV('<path d="M9 3h6v9l3.5 3.2a2.8 2.8 0 0 1-3.8 4.1L9 15.5Z"/><path d="M9 6h6"/>'),
    khaki: SV('<path d="M8 3 3 6v15h18V6l-5-3-4 4-4-4Z"/><path d="M12 7v14M7 12h3M14 12h3"/>'),
    sheet: SV('<rect x="3" y="9" width="18" height="10" rx="2"/><rect x="5" y="5" width="14" height="6" rx="2"/>'),
    towel: SV('<rect x="6" y="3" width="12" height="18" rx="1.5"/><path d="M6 16h12M6 18h12"/>'),
    clock: SV('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    bag: SV('<path d="M5 9h14l-1.2 11H6.2Z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/>'),
    house: SV('<path d="M3 11 12 4l9 7v9h-6v-6H9v6H3Z"/>')
  };
  const FACTS = [["polo", "White polo and shorts, daily"], ["sock", "Socks, daily"], ["khaki", "1 khaki wash"], ["sheet", "3 bedsheet washes"], ["towel", "3 towel washes"], ["clock", "Back within 48 hours"], ["bag", "Free pickup"], ["house", "₦200 hostel delivery"]];
  let fi = 0;

  // Thin-film texture: thickness drains downward and swirls; colour follows interference bands
  const TEX = 256, tex = document.createElement("canvas"); tex.width = tex.height = TEX;
  (() => {
    const t = tex.getContext("2d"), img = t.createImageData(TEX, TEX), d = img.data;
    for (let y = 0; y < TEX; y++) for (let x = 0; x < TEX; x++) {
      const u = x / TEX, v = y / TEX;
      const swirl = Math.sin(u * 9 + Math.sin(v * 7) * 2.2) * .5 + Math.sin((u + v) * 6.5 + Math.cos(u * 5) * 1.6) * .35 + Math.sin(v * 13 - u * 4) * .15;
      const p = 6.2832 * ((v * .9 + swirl * .42) * 1.35), i = (y * TEX + x) * 4;
      d[i] = (.5 + .5 * Math.cos(p)) * 130 + 118; d[i + 1] = (.5 + .5 * Math.cos(p + 2.1)) * 130 + 118; d[i + 2] = (.5 + .5 * Math.cos(p + 4.2)) * 130 + 125; d[i + 3] = 255;
    }
    t.putImageData(img, 0, 0);
  })();
  const filmRGB = h => { const p = 6.2832 * h; return [(.5 + .5 * Math.cos(p)) * 178 + 77, (.5 + .5 * Math.cos(p + 2.1)) * 178 + 77, (.5 + .5 * Math.cos(p + 4.2)) * 178 + 77].map(Math.round); };
  const spr = document.createElement("canvas"), sx = spr.getContext("2d");

  let W = 0, H = 0, dpr = 1, B = [], fx = [], ptr = { x: -1e4, y: -1e4, vx: 0, vy: 0, t: 0 }, vis = true, raf = 0, last = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  function make(fromBottom) {
    const small = W < 720, r = small ? rnd(13, 34) : rnd(15, 58);
    return { r, x: rnd(r, Math.max(r + 1, W - r)), y: fromBottom ? H + r + rnd(10, 80) : rnd(r + 60, Math.max(r + 61, H - r)),
      vx: rnd(-8, 8), vy: rnd(-22, -8), d: 0, dv: 0, da: 0, fa: rnd(0, 6.28), fs: rnd(.08, .3) * (Math.random() < .5 ? -1 : 1), ph: rnd(0, 100), alive: true, wait: 0 };
  }
  function resize() {
    const r = hero.getBoundingClientRect(), changed = Math.abs(r.width - W) > 60 || !B.length;
    W = r.width; H = r.height; dpr = Math.min(2, devicePixelRatio || 1);
    cvs.width = Math.round(W * dpr); cvs.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (changed) B = Array.from({ length: W < 720 ? 5 : 9 }, () => make(false));
    draw(performance.now());
  }

  function renderBubble(b, t) {
    const r = b.r, size = Math.ceil((r * 2 + 8) * dpr);
    if (spr.width < size || spr.height < size) { spr.width = size; spr.height = size; }
    sx.setTransform(1, 0, 0, 1, 0, 0); sx.clearRect(0, 0, size + 2, size + 2);
    sx.setTransform(dpr, 0, 0, dpr, size / 2, size / 2);
    // film colour, rotating slowly as the film flows
    sx.save(); sx.beginPath(); sx.arc(0, 0, r, 0, 6.2832); sx.clip();
    sx.rotate(b.fa); sx.drawImage(tex, -r * 1.5, -r * 1.5, r * 3, r * 3); sx.rotate(-b.fa);
    // Fresnel: colour gathers at the rim, the middle stays nearly clear
    sx.globalCompositeOperation = "destination-in";
    const fr = sx.createRadialGradient(0, 0, 0, 0, 0, r);
    fr.addColorStop(0, "rgba(0,0,0,.05)"); fr.addColorStop(.55, "rgba(0,0,0,.1)"); fr.addColorStop(.8, "rgba(0,0,0,.34)"); fr.addColorStop(.94, "rgba(0,0,0,.72)"); fr.addColorStop(1, "rgba(0,0,0,.85)");
    sx.fillStyle = fr; sx.fillRect(-r, -r, r * 2, r * 2);
    sx.globalCompositeOperation = "source-over";
    // a cool body tint so the highlights read against a white page, darker away from the light
    const sh = sx.createLinearGradient(-r, -r, r, r);
    sh.addColorStop(0, "rgba(214,226,240,.10)"); sh.addColorStop(1, "rgba(80,100,140,.14)");
    sx.fillStyle = sh; sx.fillRect(-r, -r, r * 2, r * 2);
    sx.restore();
    // refracted edge
    sx.lineWidth = Math.max(.8, r * .022); sx.strokeStyle = "rgba(70,90,125,.38)";
    sx.beginPath(); sx.arc(0, 0, r - sx.lineWidth / 2, 0, 6.2832); sx.stroke();
    // window reflection, upper left
    const wg = sx.createLinearGradient(-r * .7, -r * .7, -r * .25, -r * .25);
    wg.addColorStop(0, "rgba(255,255,255,.98)"); wg.addColorStop(1, "rgba(255,255,255,.55)");
    sx.fillStyle = wg; sx.strokeStyle = "rgba(140,160,190,.35)"; sx.lineWidth = .6;
    sx.beginPath(); sx.arc(0, 0, r * .8, Math.PI * 1.06, Math.PI * 1.44); sx.arc(0, 0, r * .6, Math.PI * 1.44, Math.PI * 1.06, true); sx.closePath(); sx.fill(); sx.stroke();
    sx.fillStyle = "#fff"; sx.beginPath(); sx.arc(-r * .14, -r * .66, Math.max(1, r * .05), 0, 6.2832); sx.fill(); sx.stroke();
    // lower secondary reflection
    sx.strokeStyle = "rgba(255,255,255,.85)"; sx.lineWidth = Math.max(1, r * .05); sx.lineCap = "round";
    sx.beginPath(); sx.arc(0, 0, r * .78, Math.PI * .12, Math.PI * .38); sx.stroke();
    // place it, squashed along the last impact direction
    const s = 1 + b.d + Math.sin(t * .003 + b.ph) * .012;
    ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.da); ctx.scale(s, 1 / s); ctx.rotate(-b.da);
    ctx.drawImage(spr, 0, 0, size, size, -size / 2 / dpr, -size / 2 / dpr, size / dpr, size / dpr);
    ctx.restore();
  }

  function step(dt, t) {
    for (const b of B) {
      if (!b.alive) { b.wait -= dt; if (b.wait <= 0) Object.assign(b, make(true)); continue; }
      const tx = Math.sin(t * .0005 + b.ph) * 14 + Math.sin(t * .0013 + b.ph * 2) * 6;
      b.vx += (tx - b.vx) * dt * .9;                       // air currents
      b.vy += (-(10 + b.r * .35) - b.vy) * dt * .8;        // buoyancy against drag
      const dx = b.x - ptr.x, dy = b.y - ptr.y, dist = Math.hypot(dx, dy), reach = b.r + 70;
      if (dist < reach && dist > .1) {                     // the cursor's wake pushes bubbles away
        const f = 1 - dist / reach;
        b.vx += (dx / dist * 260 + ptr.vx * .5) * f * dt; b.vy += (dy / dist * 260 + ptr.vy * .5) * f * dt;
        b.dv += f * 9 * dt; b.da = Math.atan2(dy, dx);
      }
    }
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const a = B[i], c = B[j]; if (!a.alive || !c.alive) continue;
      const dx = c.x - a.x, dy = c.y - a.y, dd = Math.hypot(dx, dy), min = a.r + c.r;
      if (dd > 0 && dd < min) {                            // soft, slightly elastic collisions
        const nx = dx / dd, ny = dy / dd, o = (min - dd) / 2;
        a.x -= nx * o; a.y -= ny * o; c.x += nx * o; c.y += ny * o;
        const rv = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
        if (rv < 0) { const k = -rv * .4; a.vx -= nx * k; a.vy -= ny * k; c.vx += nx * k; c.vy += ny * k; a.dv -= .8 + k * .02; c.dv -= .8 + k * .02; }
        a.da = c.da = Math.atan2(ny, nx);
      }
    }
    for (const b of B) {
      if (!b.alive) continue;
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * .6; b.dv += .6; b.da = 0; }
      if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * .6; b.dv += .6; b.da = 0; }
      if (b.y < -b.r * 2) Object.assign(b, make(true));
      b.dv += (-140 * b.d - 6 * b.dv) * dt; b.d = Math.max(-.16, Math.min(.16, b.d + b.dv * dt));   // jelly spring
      b.fa += b.fs * dt;
    }
  }
  function stepFx(dt) {
    for (const e of fx) {
      e.age += dt;
      if (e.k === "drop") { e.vx *= 1 - dt * 1.6; e.vy += 760 * dt; e.x += e.vx * dt; e.y += e.vy * dt; }
      if (e.k === "shard") { e.vx *= 1 - dt * 3; e.vy += 220 * dt; e.x += e.vx * dt; e.y += e.vy * dt; e.a += e.rot * dt; }
    }
    fx = fx.filter(e => e.age < e.life);
  }
  function drawFx() {
    for (const e of fx) {
      const p = e.age / e.life;
      ctx.save();
      if (e.k === "film") {               // the film tears open from the rupture and retracts into a thickening rim
        const hole = Math.min(6.2, p * 6.6), rr = e.r * (1 - p * .12);
        const [r, g, b] = filmRGB(.15);
        ctx.strokeStyle = `rgba(${r},${g},${b},${.85 * (1 - p)})`; ctx.lineWidth = e.r * .03 + p * e.r * .14; ctx.lineCap = "round";
        ctx.beginPath(); ctx.arc(e.x, e.y, rr, e.a0 + hole / 2, e.a0 - hole / 2 + 6.2832); ctx.stroke();
        ctx.strokeStyle = `rgba(70,90,125,${.3 * (1 - p)})`; ctx.lineWidth = .8;
        ctx.beginPath(); ctx.arc(e.x, e.y, rr + e.r * .04, e.a0 + hole / 2, e.a0 - hole / 2 + 6.2832); ctx.stroke();
      } else if (e.k === "ring") {
        ctx.strokeStyle = `rgba(110,140,185,${.28 * (1 - p)})`; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(e.x, e.y, e.r * (1 + p * .55), 0, 6.2832); ctx.stroke();
      } else if (e.k === "drop") {        // tiny droplets, each a lens with its own glint
        const [r, g, b] = filmRGB(e.h), s = e.s * (1 - p * .4);
        ctx.globalAlpha = 1 - p * p;
        const dg = ctx.createRadialGradient(e.x - s * .3, e.y - s * .3, 0, e.x, e.y, s);
        dg.addColorStop(0, "rgba(255,255,255,.95)"); dg.addColorStop(.6, `rgba(${r},${g},${b},.55)`); dg.addColorStop(1, "rgba(80,100,140,.55)");
        ctx.fillStyle = dg; ctx.beginPath(); ctx.arc(e.x, e.y, s, 0, 6.2832); ctx.fill();
      } else if (e.k === "shard") {       // curled fragments of film
        const [r, g, b] = filmRGB(e.h);
        ctx.strokeStyle = `rgba(${r},${g},${b},${.9 * (1 - p)})`; ctx.lineWidth = 1.6; ctx.lineCap = "round";
        ctx.beginPath(); ctx.arc(e.x, e.y, e.r, e.a, e.a + e.len); ctx.stroke();
      }
      ctx.restore();
    }
  }
  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    for (const b of B) if (b.alive) renderBubble(b, t);
    drawFx();
  }
  function frame(t) {
    const dt = Math.min(.04, (t - (last || t)) / 1000); last = t;
    if (live) step(dt, t);
    stepFx(dt); draw(t);
    if ((live && vis && !document.hidden) || fx.length) raf = requestAnimationFrame(frame); else { raf = 0; last = 0; }
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  function emerge(x, y) {
    const [ico, text] = FACTS[fi++ % FACTS.length];
    const chip = el("span", "pop-item"), i = el("i", "", PI[ico]), b = el("b"); b.textContent = text;
    chip.append(i, b); chip.setAttribute("aria-hidden", "true");
    chip.style.left = Math.min(Math.max(x, 130), W - 130) + "px"; chip.style.top = Math.max(y, 60) + "px";
    hero.append(chip);
    if (!chip.animate) { setTimeout(() => chip.remove(), 2400); return; }
    if (!live) { chip.animate([{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .8 }, { opacity: 0 }], { duration: 2200, fill: "forwards" }).onfinish = () => chip.remove(); return; }
    const sw = rnd(-16, 16);
    chip.animate([
      { transform: "translate(-50%,-50%) scale(.15) rotate(-16deg)", filter: "blur(10px)", opacity: 0 },
      { transform: "translate(-50%,-62%) scale(1.12) rotate(3deg)", filter: "blur(0px)", opacity: 1, offset: .13, easing: "cubic-bezier(.2,.8,.3,1)" },
      { transform: "translate(-50%,-66%) scale(1) rotate(0deg)", filter: "blur(0px)", opacity: 1, offset: .24, easing: "ease-in-out" },
      { transform: `translate(calc(-50% + ${sw}px),-170%) scale(1) rotate(${sw / 8}deg)`, filter: "blur(0px)", opacity: 1, offset: .78, easing: "ease-in" },
      { transform: `translate(calc(-50% + ${sw * 1.5}px),-250%) scale(.9) rotate(${sw / 5}deg)`, filter: "blur(6px)", opacity: 0 }
    ], { duration: 3000, fill: "forwards" }).onfinish = () => chip.remove();
    i.animate([{ transform: "scale(0) rotate(-120deg)" }, { transform: "scale(1.25) rotate(12deg)", offset: .6 }, { transform: "scale(1) rotate(0deg)" }], { duration: 560, delay: 80, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" });
    b.animate([{ clipPath: "inset(0 100% 0 0)", transform: "translateX(-6px)" }, { clipPath: "inset(0 0 0 0)", transform: "translateX(0)" }], { duration: 460, delay: 200, easing: "cubic-bezier(.3,.7,.2,1)", fill: "backwards" });
  }
  function pop(b, px, py) {
    b.alive = false; b.wait = rnd(1.4, 2.4);
    const a0 = Math.atan2(py - b.y, px - b.x);
    fx.push({ k: "film", x: b.x, y: b.y, r: b.r, a0, age: 0, life: .16 });
    fx.push({ k: "ring", x: b.x, y: b.y, r: b.r, age: 0, life: .38 });
    const n = Math.round(12 + b.r * .4);
    for (let i = 0; i < n; i++) {         // the retracting film flings droplets away from the tear
      const a = a0 + Math.PI + rnd(-2, 2), sp = rnd(110, 330) * (.6 + b.r / 70), rr = b.r * rnd(.75, 1);
      fx.push({ k: "drop", x: b.x + Math.cos(a) * rr, y: b.y + Math.sin(a) * rr, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 70, s: rnd(.9, 2.6), h: rnd(0, 1), age: 0, life: rnd(.5, .85) });
    }
    for (let i = 0; i < 6; i++) {
      const a = a0 + Math.PI + rnd(-1.5, 1.5);
      fx.push({ k: "shard", x: b.x + Math.cos(a) * b.r * .9, y: b.y + Math.sin(a) * b.r * .9, vx: Math.cos(a) * rnd(60, 170), vy: Math.sin(a) * rnd(60, 170), a: a - .4, len: rnd(.3, .7), r: b.r * rnd(.2, .45), rot: rnd(-7, 7), h: rnd(0, 1), age: 0, life: rnd(.25, .42) });
    }
    emerge(b.x, b.y);
    kick();
  }
  const local = e => { const r = hero.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const hit = p => { let best = null, bd = Infinity; for (const b of B) { if (!b.alive) continue; const d = Math.hypot(b.x - p.x, b.y - p.y); if (d < Math.max(b.r, 18) && d < bd) { best = b; bd = d; } } return best; };

  const onDown = e => { if (e.target.closest("a, button, input, label")) return; const p = local(e), b = hit(p); if (b) pop(b, p.x, p.y); };
  const onMove = e => {
    const p = local(e), now = performance.now(), dt = Math.max(16, now - ptr.t) / 1000;
    if (e.pointerType === "mouse") { ptr.vx = (p.x - ptr.x) / dt; ptr.vy = (p.y - ptr.y) / dt; if (Math.abs(ptr.vx) > 3000) ptr.vx = ptr.vy = 0; ptr.x = p.x; ptr.y = p.y; ptr.t = now; }
    hero.style.cursor = !e.target.closest("a, button, input") && hit(p) ? "pointer" : "";
  };
  const onLeave = () => { ptr.x = ptr.y = -1e4; ptr.vx = ptr.vy = 0; hero.style.cursor = ""; };
  const onVis = () => { if (!document.hidden) kick(); };
  hero.addEventListener("pointerdown", onDown);
  hero.addEventListener("pointermove", onMove);
  hero.addEventListener("pointerleave", onLeave);
  document.addEventListener("visibilitychange", onVis);
  const io = new IntersectionObserver(([en]) => { vis = en.isIntersecting; if (vis) kick(); });
  io.observe(hero);
  const ro = new ResizeObserver(resize);
  ro.observe(hero);
  resize(); kick();

  return () => {
    cancelAnimationFrame(raf); raf = 0;
    hero.removeEventListener("pointerdown", onDown);
    hero.removeEventListener("pointermove", onMove);
    hero.removeEventListener("pointerleave", onLeave);
    document.removeEventListener("visibilitychange", onVis);
    io.disconnect(); ro.disconnect();
    hero.querySelectorAll(".pop-item").forEach(n => n.remove());
  };
}
