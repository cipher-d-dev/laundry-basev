import { el, motionOK } from "./motion.js";

/* A small soap-bubble pop with droplets, used when a planned wash is removed. */
export function burst(target) {
  if (!motionOK() || !target.animate) return;
  const r = target.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const g = el("span", "ghost-bub"); g.style.left = cx + "px"; g.style.top = cy + "px"; document.body.append(g);
  g.animate([{ transform: "translate(-50%,-50%) scale(1)", opacity: 1 }, { transform: "translate(-50%,-50%) scale(1.4)", opacity: 0 }], { duration: 170, easing: "ease-out" }).onfinish = () => g.remove();
  for (let i = 0; i < 10; i++) {
    const d = el("span", "drop"); d.style.left = cx + "px"; d.style.top = cy + "px"; document.body.append(d);
    const a = i / 10 * 6.283 + Math.random() * .5, dist = 16 + Math.random() * 18;
    d.animate([
      { transform: "translate(-50%,-50%) translate(0,0) scale(1)", opacity: 1 },
      { transform: `translate(-50%,-50%) translate(${Math.cos(a) * dist}px, ${Math.sin(a) * dist + 14}px) scale(.35)`, opacity: 0 }
    ], { duration: 460 + Math.random() * 220, easing: "cubic-bezier(.1,.7,.4,1)" }).onfinish = () => d.remove();
  }
}
