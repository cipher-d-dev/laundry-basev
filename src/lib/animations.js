/* Page animations. Each runs inside a GSAP context scoped to the page, so leaving the page reverts
   every tween, pin and ScrollTrigger it created. Nothing runs when the visitor prefers reduced motion. */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionOK } from "./motion.js";

gsap.registerPlugin(ScrollTrigger);

function run(root, fn) {
  if (!root || !motionOK()) return () => {};
  const ctx = gsap.context(() => fn(s => root.querySelector(s)), root);
  requestAnimationFrame(() => ScrollTrigger.refresh());
  return () => ctx.revert();
}

const pageHero = () => gsap.from(".page-hero h1", { y: 40, opacity: 0, duration: .9, ease: "power4.out", delay: .1 });

const pegLine = (section, $) => {
  if ($(section + " .story-line")) gsap.from(section + " .pegs li", { y: -50, rotation: i => (i % 2 ? 7 : -7), transformOrigin: "50% 0%", duration: 1.1, ease: "back.out(1.6)", stagger: .12, scrollTrigger: { trigger: section + " .story-line", start: "top 78%" } });
};

export const animateHome = root => run(root, $ => {
  gsap.from(".hero h1 .w", { yPercent: 110, duration: 1, ease: "power4.out", stagger: .07, delay: .15 });
  gsap.from(".hang", { y: -150, rotation: i => (i % 2 ? 14 : -14), transformOrigin: "50% 0%", duration: 1.5, ease: "elastic.out(1, .5)", stagger: .09, delay: .35 });
  gsap.from(".pins use", { y: -60, opacity: 0, duration: .5, ease: "power2.out", stagger: .04, delay: .9 });
  gsap.to(".hang", { rotation: () => gsap.utils.random(-2.2, 2.2), transformOrigin: "50% 0%", duration: () => gsap.utils.random(2.6, 3.6), repeat: -1, yoyo: true, ease: "sine.inOut", delay: 2.2 });
  if ($(".pillar-grid")) gsap.from(".pillar .art > *", { y: 30, rotation: -6, transformOrigin: "50% 100%", duration: 1.1, ease: "elastic.out(1, .55)", stagger: .12, scrollTrigger: { trigger: ".pillar-grid", start: "top 80%" } });
  if ($(".band-navy")) gsap.from(".band-navy .price", { yPercent: 40, duration: .9, ease: "power4.out", scrollTrigger: { trigger: ".band-navy", start: "top 75%" } });
});

export const animateAbout = root => run(root, $ => {
  pageHero();
  if ($(".values")) gsap.from(".values li", { y: -30, rotation: i => (i % 2 ? 5 : -5), transformOrigin: "50% 0%", duration: 1, ease: "back.out(1.6)", stagger: .07, scrollTrigger: { trigger: ".values", start: "top 82%" } });
  pegLine(".story", $);
  pegLine("#team", $);
  pegLine("#cat", $);
  if ($(".portrait")) gsap.from(".portrait", { y: -40, rotation: -9, transformOrigin: "50% 0%", duration: 1.5, ease: "elastic.out(1, .5)", scrollTrigger: { trigger: "#founder", start: "top 70%" } });
});

export const animateCamp = root => run(root, $ => {
  pageHero();

  /* scene 1: dust off */
  if ($("#s1")) gsap.timeline({ scrollTrigger: { trigger: "#s1", start: "top top", end: "+=130%", scrub: .6, pin: true } })
    .to(".dust > *", { opacity: 0, scale: .2, transformOrigin: "50% 50%", stagger: { each: .02, from: "random" }, duration: .5 }, .1)
    .fromTo(".s1-bub", { opacity: 0, y: 70, scale: .4, transformOrigin: "50% 50%" }, { opacity: 1, y: -10, scale: 1, stagger: .05, duration: .5 }, 0)
    .to(".s1-bub", { y: -120, stagger: .03, duration: .28, ease: "none" }, .6)
    .to(".s1-bub", { scale: 1.28, opacity: 0, transformOrigin: "50% 50%", stagger: .035, duration: .05 }, .84)
    .to(".s1-a", { opacity: 0, y: -24, duration: .14 }, .3)
    .fromTo(".s1-b", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .16 }, .5)
    .fromTo(".s1-shirt", { rotation: -3, transformOrigin: "50% 10%" }, { rotation: 2, duration: 1.2 }, 0);

  /* soap-film wobble on the scene bubbles */
  gsap.utils.toArray(root.querySelectorAll(".jelly")).forEach(u => gsap.to(u, { scaleX: 1.06, scaleY: .94, transformOrigin: "50% 50%", duration: gsap.utils.random(.7, 1.2), repeat: -1, yoyo: true, ease: "sine.inOut" }));
  gsap.utils.toArray(root.querySelectorAll(".fm")).forEach(u => gsap.to(u, { scaleX: 1.08, scaleY: .93, transformOrigin: "50% 50%", duration: gsap.utils.random(.4, .8), repeat: -1, yoyo: true, ease: "sine.inOut" }));

  /* scene 2: bag drop and count */
  if ($("#s2")) {
    const count = $("#count");
    const drops = [["#d1", 30, 10, 160, 168, -12], ["#d2", 214, 28, 140, 127, 10], ["#d3", 150, 160, 52, 88, -20], ["#d4", 236, 150, 86, 118, 14]];
    const t2 = gsap.timeline({ scrollTrigger: { trigger: "#s2", start: "top top", end: "+=170%", scrub: .5, pin: true } });
    const ends = [];
    drops.forEach(([id, x, y, w, h, r], i) => {
      const dx = 200 - (x + w / 2), dy = 408 - (y + h / 2);
      t2.to(id, { x: dx, y: dy, rotation: r, transformOrigin: "50% 50%", duration: 1, ease: "power2.in" }, i * .9);
      t2.fromTo("#bag", { scaleY: 1 }, { scaleY: .965, transformOrigin: "50% 100%", duration: .12, yoyo: true, repeat: 1, immediateRender: false }, i * .9 + 1);
      ends.push(i * .9 + 1);
    });
    t2.fromTo("#tag", { rotation: -75, opacity: 0, svgOrigin: "280 306" }, { rotation: 0, opacity: 1, duration: .9, ease: "back.out(2.2)" }, 4.2);
    t2.to({}, { duration: .4 });
    const setCount = () => { const t = t2.time(); count.textContent = ends.filter(e => t >= e).length; };
    t2.eventCallback("onUpdate", setCount); setCount();
  }

  /* scene 3: wash */
  if ($("#s3")) {
    const lis = [...root.querySelectorAll("#stages li")], disp = $("#disp"), arc = $("#clock-arc");
    const C = 169.6;
    gsap.set("#water", { y: 120 });
    gsap.to("#wave", { x: -60, duration: 2.4, ease: "none", repeat: -1 });
    const t3 = gsap.timeline({ scrollTrigger: { trigger: "#s3", start: "top top", end: "+=220%", scrub: .5, pin: true } });
    t3.to("#drum", { rotation: 1080, svgOrigin: "180 270", ease: "none", duration: 10 }, 0)
      .to("#knob", { rotation: 300, svgOrigin: "304 52", ease: "none", duration: 10 }, 0)
      .to("#water", { y: 0, duration: 1.6, ease: "power1.out" }, 2)
      .fromTo(".fm", { opacity: 0, y: 30 }, { opacity: 1, y: -16, stagger: .15, duration: 1.2 }, 2.6)
      .to(".fm", { opacity: 0, duration: .6 }, 5.2)
      .to("#water", { y: 130, duration: 1.4, ease: "power1.in" }, 5.4);
    const upd3 = () => {
      const p = t3.progress();
      const idx = p < .2 ? 0 : p < .55 ? 1 : p < .82 ? 2 : 3;
      lis.forEach((li, i) => li.classList.toggle("on", i === idx));
      disp.textContent = Math.round(p * 48) + "h";
      arc.setAttribute("stroke-dashoffset", (C * (1 - p)).toFixed(1));
    };
    t3.eventCallback("onUpdate", upd3); upd3();
  }

  /* scene 4: the ready notification arrives */
  if ($("#notif")) gsap.from("#notif", { y: -46, scale: .9, duration: .9, ease: "back.out(1.8)", scrollTrigger: { trigger: "#ready", start: "top 60%", toggleActions: "play none none reverse" } });

  /* price lands */
  if ($(".package-head")) gsap.from(".package-head .price", { yPercent: 40, duration: .9, ease: "power4.out", scrollTrigger: { trigger: ".package-head", start: "top 75%" } });
});

export const animateAcademy = root => run(root, $ => {
  pageHero();
  if ($(".rail")) gsap.from(".cards li", { x: -140, rotation: -12, transformOrigin: "50% 0%", duration: 1.3, ease: "elastic.out(1, .6)", stagger: .14, scrollTrigger: { trigger: ".rail", start: "top 78%" } });
  if ($(".depts")) gsap.from(".depts li", { y: -30, rotation: i => (i % 2 ? 4 : -4), transformOrigin: "50% 0%", duration: 1, ease: "back.out(1.6)", stagger: .06, scrollTrigger: { trigger: ".depts", start: "top 82%" } });
});

export const animateContact = root => run(root, () => { pageHero(); });
