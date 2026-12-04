import { useLayoutEffect, useRef } from "react";
import Planner from "../components/Planner.jsx";
import TrackOrder from "../components/TrackOrder.jsx";
import { animateCamp } from "../lib/animations.js";

export default function Camp() {
  const root = useRef(null);
  useLayoutEffect(() => animateCamp(root.current), []);
  return (
    <div ref={root}>
        <section className="page-hero" aria-labelledby="pg-h">
          <div className="wrap">
            <p className="chapter">Camp laundry service</p>
            <h1 id="pg-h">How your laundry gets done in camp.</h1>
            <p className="lede">Subscribe, drop off, track and collect. Scroll through the whole process, then plan your three weeks.</p>
            <div className="jump"><a href="#story-start">Why subscribe</a><a href="#dropoff">Drop-off</a><a href="#wash">The wash</a><a href="#ready">Pickup and tracking</a><a href="#package">Package and planner</a><a href="#faq">Questions</a></div>
          </div>
          <svg className="hero-deco" viewBox="0 0 360 250" aria-hidden="true"><g transform="translate(70 20)"><use href="#g-sheet" x="0" y="120" width="220" height="120" /><use href="#g-sheet" x="14" y="80" width="192" height="104" /><use href="#g-sheet" x="26" y="44" width="168" height="92" /></g></svg>
        </section>
        {/* 1: dust */}
        <section className="scene pinned" id="story-start" aria-labelledby="s1-title">
          <div className="wrap scene-in" id="s1">
            <div className="scene-copy">
              <p className="chapter">During camp</p>
              <div className="swap">
                <div className="s1-a stack">
                  <h2 id="s1-title">Camp days are long. Whites don’t stay white.</h2>
                  <p className="lede" style={{marginTop: "20px"}}>Between drills and a full programme of activities, there’s little time left over for washing.</p>
                </div>
                <div className="s1-b">
                  <h2>Fresh whites, every day of camp.</h2>
                  <p className="lede" style={{marginTop: "20px"}}>Your subscription covers one white polo and one pair of shorts a day, with a pair of socks in the same load.</p>
                </div>
              </div>
            </div>
            <div className="visual">
              <svg className="dust-shirt" viewBox="0 0 400 420" aria-hidden="true">
                <g className="s1-shirt"><use href="#g-polo" width="400" height="420" />
                  <g className="dust" fill="#A8956A">
                    <ellipse cx="182" cy="282" rx="26" ry="10" transform="rotate(-18 182 282)" opacity=".28" />
                    <ellipse cx="262" cy="316" rx="18" ry="8" transform="rotate(12 262 316)" opacity=".25" />
                    <ellipse cx="132" cy="214" rx="14" ry="6" opacity=".22" />
                    <circle cx="150" cy="200" r="5" /><circle cx="170" cy="232" r="3" /><circle cx="242" cy="262" r="5" /><circle cx="262" cy="222" r="3" />
                    <circle cx="200" cy="304" r="6" /><circle cx="130" cy="322" r="4" /><circle cx="282" cy="326" r="5" /><circle cx="222" cy="182" r="3" />
                    <circle cx="112" cy="254" r="4" /><circle cx="300" cy="262" r="3" /><circle cx="190" cy="352" r="4" /><circle cx="252" cy="352" r="3" />
                    <circle cx="58" cy="150" r="3" /><circle cx="350" cy="140" r="4" /><circle cx="160" cy="262" r="2.5" /><circle cx="232" cy="236" r="2.5" />
                  </g>
                </g>
                <g className="s1-bubs">
                  <g transform="translate(130 320)"><g className="s1-bub"><use className="jelly" href="#bub" x="-34" y="-34" width="68" height="68" /></g></g>
                  <g transform="translate(236 280)"><g className="s1-bub"><use className="jelly" href="#bub" x="-22" y="-22" width="44" height="44" /></g></g>
                  <g transform="translate(292 340)"><g className="s1-bub"><use className="jelly" href="#bub" x="-28" y="-28" width="56" height="56" /></g></g>
                  <g transform="translate(186 226)"><g className="s1-bub"><use className="jelly" href="#bub" x="-16" y="-16" width="32" height="32" /></g></g>
                  <g transform="translate(110 236)"><g className="s1-bub"><use className="jelly" href="#bub" x="-12" y="-12" width="24" height="24" /></g></g>
                  <g transform="translate(62 160)"><g className="s1-bub"><use className="jelly" href="#bub" x="-14" y="-14" width="28" height="28" /></g></g>
                  <g transform="translate(340 160)"><g className="s1-bub"><use className="jelly" href="#bub" x="-18" y="-18" width="36" height="36" /></g></g>
                </g>
              </svg>
            </div>
          </div>
        </section>

        {/* 2: bag drop */}
        <section className="scene pinned" id="dropoff" aria-labelledby="s2-title">
          <div className="wrap scene-in" id="s2">
            <div className="scene-copy">
              <p className="chapter">Drop-off</p>
              <h2 id="s2-title">Drop it off. We count every item.</h2>
              <p className="lede">Bring your laundry to the Laundry Base collection point. Each item is counted, inspected and tagged to your order before it goes anywhere. Drop-off is free.</p>
              <div className="counter" aria-live="polite"><b id="count">4</b><span>items counted<br />and tagged to LB-0248</span></div>
            </div>
            <div className="visual bag-visual">
              <svg viewBox="0 0 400 520" aria-hidden="true">
                <path className="c-fill c-line" d="M118 300 Q128 270 142 292 Q152 266 166 289 Q178 262 192 287 Q204 262 216 287 Q230 263 240 289 Q254 266 262 292 Q274 270 282 300 Z" />
                <ellipse cx="200" cy="300" rx="82" ry="11" fill="#EEF0F2" className="c-line" />
                <g id="drop">
                  <use id="d1" href="#g-polo" x="30" y="10" width="160" height="168" />
                  <use id="d2" href="#g-shorts" x="214" y="28" width="140" height="127" />
                  <use id="d3" href="#g-sock" x="150" y="160" width="52" height="88" />
                  <use id="d4" href="#g-towel" x="236" y="150" width="86" height="118" />
                </g>
                <g id="bag">
                  <path className="c-fill c-line" d="M120 304 C60 340 52 450 94 492 Q200 528 306 492 C348 450 340 340 280 304 Q200 322 120 304 Z" />
                  <path className="c-soft" d="M140 318 C110 360 106 430 122 486 M260 318 C290 360 294 430 278 486 M200 324 C196 380 204 440 200 506" />
                  <path className="c-line" fill="none" d="M120 304 Q200 322 280 304 M122 312 Q200 330 278 312" />
                  <path className="c-line" fill="none" d="M236 318 C228 346 214 360 198 366 M246 318 C252 350 266 364 284 368" />
                  <circle cx="241" cy="317" r="4" className="c-fill c-line" />
                </g>
                <g id="tag">
                  <path className="c-line" fill="none" d="M280 306 C304 314 318 330 322 348" />
                  <g transform="translate(300 344) rotate(8)">
                    <path className="n-fill c-line" d="M14 0 H96 Q104 0 104 8 V58 Q104 66 96 66 H14 L0 33 Z" />
                    <circle cx="20" cy="33" r="5" className="c-fill c-line" />
                    <text x="34" y="30" fontFamily="Geist, system-ui, sans-serif" fontSize="15" fontWeight="600" fill="#FFFFFF">LB-0248</text>
                    <text x="34" y="48" fontFamily="Geist, system-ui, sans-serif" fontSize="12" fill="#D6DFEE">4 items</text>
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </section>

        {/* 3: wash */}
        <section className="scene pinned" id="wash" aria-labelledby="s3-title">
          <div className="wrap scene-in" id="s3">
            <div className="scene-copy">
              <p className="chapter">Processing</p>
              <h2 id="s3-title">Then it goes through the wash.</h2>
              <ol className="stages" id="stages">
                <li><svg width="28" height="28" aria-hidden="true"><use href="#i-sort" /></svg><b>Sorted</b><span>By colour, fabric, garment type and wash needs</span></li>
                <li><svg width="28" height="28" aria-hidden="true"><use href="#i-tub" /></svg><b>Washed</b><span>Following hygiene and handling procedures</span></li>
                <li><svg width="28" height="28" aria-hidden="true"><use href="#i-iron" /></svg><b>Dried and finished</b><span>Dried, finished and quality-checked</span></li>
                <li><svg width="28" height="28" aria-hidden="true"><use href="#i-check" /></svg><b>Packed</b><span>Packed on its own, count matched to your tag</span></li>
              </ol>
              <div className="clock">
                <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" fill="none" stroke="#E5E7EA" strokeWidth="6" /><circle id="clock-arc" cx="32" cy="32" r="27" fill="none" stroke="#16181B" strokeWidth="6" strokeLinecap="round" transform="rotate(-90 32 32)" strokeDasharray="169.6" strokeDashoffset="0" /></svg>
                <p><b>Within 48 hours</b><br />from when your laundry is accepted at the collection point.</p>
              </div>
            </div>
            <div className="visual washer-visual">
              <svg viewBox="0 0 360 440" aria-hidden="true">
                <defs><clipPath id="glass"><circle cx="180" cy="270" r="98" /></clipPath></defs>
                <rect className="c-fill c-line" x="10" y="10" width="340" height="420" rx="34" />
                <path className="c-line" fill="none" d="M10 92 H350" />
                <rect x="36" y="34" width="120" height="36" rx="9" fill="#F3F5F6" className="c-line" />
                <text id="disp" x="96" y="58" textAnchor="middle" fontFamily="Geist, system-ui, sans-serif" fontSize="17" fontWeight="600" fill="#16181B">48h</text>
                <circle cx="226" cy="52" r="6" className="c-fill c-line" /><circle cx="252" cy="52" r="6" className="c-fill c-line" />
                <g id="knob"><circle cx="304" cy="52" r="18" className="c-fill c-line" /><path className="c-line" d="M304 52 V38" /></g>
                <circle cx="180" cy="270" r="128" className="c-fill c-line" />
                <circle cx="180" cy="270" r="112" fill="none" stroke="#EEF0F2" strokeWidth="12" />
                <circle cx="180" cy="270" r="98" fill="#F7FAFB" />
                <g clipPath="url(#glass)">
                  <g id="water" transform="translate(0 0)">
                    <g id="wave">
                      <path className="waterfill" d="M0 252 Q15 242 30 252 T60 252 T90 252 T120 252 T150 252 T180 252 T210 252 T240 252 T270 252 T300 252 T330 252 T360 252 T390 252 T420 252 V420 H0 Z" />
                      <path className="waterline" d="M0 252 Q15 242 30 252 T60 252 T90 252 T120 252 T150 252 T180 252 T210 252 T240 252 T270 252 T300 252 T330 252 T360 252 T390 252 T420 252" />
                    </g>
                  </g>
                  <g id="drum">
                    <use href="#g-polo" x="104" y="186" width="86" height="90" />
                    <use href="#g-shorts" x="188" y="268" width="70" height="64" />
                    <use href="#g-sock" x="126" y="290" width="26" height="44" />
                    <use href="#g-towel" x="198" y="196" width="46" height="63" />
                  </g>
                  <g id="foam">
                    <use className="fm" href="#bub" x="111" y="291" width="18" height="18" /><use className="fm" href="#bub" x="154" y="314" width="12" height="12" />
                    <use className="fm" href="#bub" x="203" y="299" width="22" height="22" /><use className="fm" href="#bub" x="241" y="283" width="14" height="14" />
                    <use className="fm" href="#bub" x="182" y="332" width="16" height="16" /><use className="fm" href="#bub" x="135" y="265" width="10" height="10" />
                    <use className="fm" href="#bub" x="92" y="246" width="16" height="16" /><use className="fm" href="#bub" x="106" y="238" width="22" height="22" />
                    <use className="fm" href="#bub" x="214" y="240" width="24" height="24" /><use className="fm" href="#bub" x="236" y="248" width="14" height="14" />
                    <use className="fm" href="#bub" x="258" y="242" width="12" height="12" />
                  </g>
                </g>
                <circle cx="180" cy="270" r="98" fill="none" className="c-line" />
                <path d="M118 214 A82 82 0 0 1 166 190" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".9" />
              </svg>
            </div>
          </div>
        </section>
        {/* 4: ready */}
        <section className="scene" id="ready" aria-labelledby="s4-title">
          <div className="wrap ready-in">
            <div className="phone" aria-hidden="true">
              <div className="notif old"><span className="ap"><svg width="20" height="20" viewBox="0 0 34 34"><circle cx="15" cy="19" r="12" fill="none" stroke="#fff" strokeWidth="2" /></svg></span><small>Laundry Base, Tuesday</small><b>Laundry received</b><p>LB-0248: 4 items counted and tagged.</p></div>
              <div className="notif" id="notif"><span className="ap"><svg width="20" height="20" viewBox="0 0 34 34"><circle cx="15" cy="19" r="12" fill="none" stroke="#fff" strokeWidth="2" /><ellipse cx="11" cy="14" rx="3" ry="1.6" transform="rotate(-35 11 14)" fill="#fff" /></svg></span><small>Laundry Base, now</small><b>Your laundry is ready</b><p>LB-0248 is packed, count confirmed. Collect it free or book hostel delivery.</p></div>
              <div className="stack-art"><svg width="190" height="150" viewBox="0 0 220 170"><use href="#g-sheet" x="0" y="50" width="220" height="120" /><use href="#g-sheet" x="14" y="12" width="192" height="104" /></svg></div>
            </div>
            <div className="scene-copy">
              <p className="chapter">Return</p>
              <h2 id="s4-title">Ready when you are.</h2>
              <p className="lede">You get a notification as soon as your order is packed. Then it’s your choice.</p>
              <div className="options">
                <div><span>Pick up at the collection point</span><b>Free</b></div>
                <div><span>Delivery to your hostel<small>Optional, where hostel delivery is approved</small></span><b>₦200</b></div>
              </div>
              <TrackOrder />
            </div>
          </div>
        </section>
        {/* 5: package */}
        <section className="package scene" id="package" aria-labelledby="pk-title">
          <div className="wrap">
            <div className="package-head">
              <div style={{display: "grid", gap: "20px"}}>
                <p className="chapter">The package</p>
                <h2 id="pk-title">Everything in one three-week subscription.</h2>
                <p className="lede">Pay once at the start of camp. You see every allowance before you pay, and you get a receipt and an order reference when you subscribe.</p>
              </div>
              <div style={{display: "grid", gap: "28px"}}>
                <p className="price">₦6,500</p>
                <dl className="terms">
                  <div><dt>Collection point pickup</dt><dd>Free</dd></div>
                  <div><dt>Hostel delivery</dt><dd>₦200<small>per delivery, where approved</small></dd></div>
                  <div><dt>Turnaround</dt><dd>48 hours<small>from accepted collection</small></dd></div>
                </dl>
              </div>
            </div>
            <Planner />
          </div>
        </section>
        {/* FAQ */}
        <section className="faq" id="faq" aria-labelledby="fq-title">
          <div className="wrap faq-in">
            <h2 id="fq-title">Questions</h2>
            <div style={{marginTop: "32px"}}>
              <details open><summary>Do I have to subscribe?</summary><p>No. The subscription is voluntary, and taking part in NYSC activities never depends on it.</p></details>
              <details><summary>When do the 48 hours start?</summary><p>From the time your laundry is accepted at the collection point, before that day’s cut-off. We tell you when we received it and when to expect it back.</p></details>
              <details><summary>Can I add items that aren’t in the package?</summary><p>Only when a separate price and process have been agreed and shown to you before you hand them in.</p></details>
              <details><summary>What if something goes missing or gets damaged?</summary><p>Every item is counted, inspected and tagged at intake, and the count is checked again at packing. If something is wrong, it goes through our lost and damaged item process, with complaints and refunds handled where applicable.</p></details>
              <details><summary>How does hostel delivery work?</summary><p>It’s optional and costs ₦200 per delivery, on top of your subscription. It depends on camp access and approved hostel delivery arrangements. Pickup at the collection point is always free.</p></details>
              <details><summary>How is my information used?</summary><p>We collect only what we need to run your laundry service, keep it secure, and don’t use it for unrelated marketing without your consent.</p></details>
            </div>
          </div>
        </section>

    </div>
  );
}
