import { useLayoutEffect, useRef } from "react";
import HeroBubbles from "../components/HeroBubbles.jsx";
import { animateHome } from "../lib/animations.js";

export default function Home() {
  const root = useRef(null);
  useLayoutEffect(() => animateHome(root.current), []);
  return (
    <div ref={root}>
        {/* HERO */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="line-wrap">
            <svg className="clothesline" viewBox="0 0 1200 280" aria-hidden="true">
              <path className="rope" d="M-40 40 Q600 124 1240 40" />
              <g className="hang" id="h-polo"><use href="#g-polo" x="110" y="31" width="220" height="231" /></g>
              <g className="hang" id="h-shorts"><use href="#g-shorts" x="378" y="66" width="150" height="136" /></g>
              <g className="hang" id="h-sock1"><use href="#g-sock" x="562" y="75" width="54" height="92" /></g>
              <g className="hang" id="h-sock2"><use href="#g-sock" x="626" y="75" width="54" height="92" transform="translate(1306 0) scale(-1 1)" /></g>
              <g className="hang" id="h-towel"><use href="#g-towel" x="716" y="70" width="110" height="151" /></g>
              <g className="hang" id="h-khaki"><use href="#g-khaki" x="880" y="29" width="220" height="231" /></g>
              <g className="pins">
                <use href="#g-peg" x="168" y="50" width="16" height="42" /><use href="#g-peg" x="256" y="56" width="16" height="42" />
                <use href="#g-peg" x="392" y="66" width="16" height="42" /><use href="#g-peg" x="494" y="70" width="16" height="42" />
                <use href="#g-peg" x="580" y="72" width="16" height="42" /><use href="#g-peg" x="645" y="72" width="16" height="42" />
                <use href="#g-peg" x="734" y="68" width="16" height="42" /><use href="#g-peg" x="794" y="66" width="16" height="42" />
                <use href="#g-peg" x="938" y="52" width="16" height="42" /><use href="#g-peg" x="1024" y="46" width="16" height="42" />
              </g>
            </svg>
          </div>
          <div className="wrap hero-text">
            <h1 id="hero-title"><span className="ln"><span className="w">Camp</span> <span className="w">whites,</span></span><span className="ln"><span className="w">handled</span> <span className="w">for</span></span><span className="ln"><span className="w">three</span> <span className="w">weeks.</span></span></h1>
            <div className="hero-side">
              <p className="lede">One ₦6,500 subscription covers your daily white polo, shorts and socks, plus your khaki, bedsheets and towels, through the whole NYSC orientation camp. Dropped off, washed and back within 48 hours.</p>
              <div className="hero-actions">
                <a className="btn" href="/camp#package">Get camp laundry</a>
                <a className="btn ghost" href="/academy#register">Join skill training</a>
                <a className="btn ghost" href="/contact#partner">Partner with us</a>
              </div>
              <p className="hint"><a className="textlink" href="/camp#ready">Track my laundry</a>. Tip: pop a bubble.</p>
            </div>
          </div>
          <HeroBubbles />
        </section>

        <section className="pillars" aria-labelledby="pl-h">
          <div className="wrap">
            <div style={{display: "grid", gap: "20px", maxWidth: "44em"}}>
              <p className="chapter">What we do</p>
              <h2 id="pl-h">From skills acquisition to business ownership.</h2>
              <p className="lede">Laundry Base brings three connected things to the NYSC orientation camp: a laundry service for corps members, practical training, and a route into running a business.</p>
            </div>
            <div className="pillar-grid">
              <article className="pillar">
                <div className="art"><svg width="120" height="120" viewBox="0 0 400 420" aria-hidden="true"><use href="#g-polo" /></svg></div>
                <p className="step">Camp service</p>
                <h3>Laundry, handled during camp</h3>
                <p>A ₦6,500 three-week subscription for your whites, khaki, bedsheets and towels, with every item counted, tagged and tracked.</p>
                <a href="/camp">See how it works</a>
              </article>
              <article className="pillar">
                <div className="art"><svg width="160" height="84" viewBox="0 0 200 104" aria-hidden="true"><use href="#g-hanger" /></svg></div>
                <p className="step">Academy</p>
                <h3>Learn the trade</h3>
                <p>Voluntary practical training in laundry operations and the business skills needed to run a service enterprise.</p>
                <a href="/academy">Explore the Academy</a>
              </article>
              <article className="pillar">
                <div className="art"><svg width="150" height="120" viewBox="0 0 150 120" aria-hidden="true"><path className="c-fill c-line" d="M14 50 H136 V114 H14 Z" /><path className="n-fill c-line" d="M8 50 L22 18 H128 L142 50 Z" /><path className="c-soft" d="M42 18 L36 50 M66 18 L64 50 M86 18 L88 50 M108 18 L114 50" /><rect className="c-fill c-line" x="30" y="66" width="44" height="48" /><rect className="c-fill c-line" x="86" y="66" width="36" height="28" rx="2" /><circle cx="64" cy="92" r="2" fill="#111418" /></svg></div>
                <p className="step">Enterprise</p>
                <h3>Build a business</h3>
                <p>An optional pathway after camp, helping selected participants set up and grow a laundry business of their own.</p>
                <a href="/academy#pathway">The enterprise pathway</a>
              </article>
            </div>
          </div>
        </section>

        <section className="band-navy" aria-labelledby="pk-h">
          <div className="wrap">
            <div style={{display: "grid", gap: "20px"}}>
              <p className="chapter" style={{color: "var(--on-navy-soft)"}}>The camp package</p>
              <h2 id="pk-h">One subscription for the whole orientation.</h2>
              <p className="lede">Daily white polo, shorts and socks, plus one khaki wash and three bedsheet and towel washes.</p>
              <div><a className="btn light" href="/camp#package">See the full package</a></div>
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
        </section>

        <section className="teaser" aria-labelledby="hw-h">
          <div className="wrap">
            <div style={{display: "grid", gap: "20px"}}>
              <p className="chapter">How it works</p>
              <h2 id="hw-h">Four steps, tracked all the way.</h2>
            </div>
            <ol className="flow">
              <li><span className="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></svg></span><b>Subscribe</b><span>Sign up with your details and pay ₦6,500 for the three weeks.</span></li>
              <li><span className="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 9h14l-1.2 11H6.2Z" /><path d="M9 9V7a3 3 0 0 1 6 0v2" /></svg></span><b>Drop off</b><span>Every item is counted, inspected and tagged at the collection point.</span></li>
              <li><span className="ic"><svg width="24" height="24" viewBox="0 0 28 28" aria-hidden="true"><use href="#i-tub" /></svg></span><b>Track it</b><span>Follow your laundry through sorting, washing, drying and packing.</span></li>
              <li><span className="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 11 12 4l9 7v9h-6v-6H9v6H3Z" /></svg></span><b>Collect</b><span>Pick up free at the collection point, or get hostel delivery for ₦200.</span></li>
            </ol>
            <div className="more"><a className="btn ghost" href="/camp">See the full process</a></div>
          </div>
        </section>

        <section className="partner-band" id="partners" aria-labelledby="pt-h">
          <div className="wrap">
            <div style={{display: "grid", gap: "20px", alignContent: "start"}}>
              <p className="chapter">Partner with us</p>
              <h2 id="pt-h">Work with Laundry Base.</h2>
              <p className="lede">For camp officials, laundry operators and organisations who want to bring the camp service, the Academy or a partnership to life.</p>
              <div><a className="btn" href="/contact#partner">Send a partnership enquiry</a></div>
            </div>
            <ul className="audiences">
              <li><b>Camp officials</b><span>Bring the laundry service and Academy to your camp, starting with a controlled pilot that follows camp rules and approved schedules.</span></li>
              <li><b>Laundry operators</b><span>Talk to us about working together on collection, processing, training or service standards.</span></li>
              <li><b>Organisations and institutions</b><span>Universities, government institutions and companies interested in subscription laundry or skills programmes.</span></li>
            </ul>
          </div>
        </section>

        <section className="about-teaser" aria-labelledby="at-h">
          <div className="wrap">
            <div style={{display: "grid", gap: "20px"}}>
              <p className="chapter">About Laundry Base</p>
              <h2 id="at-h">Subscription laundry since 2019.</h2>
              <p className="lede">Started at Bowen University, grown through Ibadan and Lagos, and now proposing a camp service and Academy for NYSC corps members.</p>
              <div><a className="btn ghost" href="/about">Our story, mission and team</a></div>
            </div>
            <div className="figures" style={{margin: "0"}}>
              <div><b>2019</b><span>Founded at Bowen University</span></div>
              <div><b>7+</b><span>Outlets in Lagos (reported)</span></div>
              <div><b>3,000+</b><span>Customers in Lagos (reported)</span></div>
            </div>
          </div>
        </section>

    </div>
  );
}
