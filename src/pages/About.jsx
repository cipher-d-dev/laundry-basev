import { useLayoutEffect, useRef } from "react";
import { animateAbout } from "../lib/animations.js";

export default function About() {
  const root = useRef(null);
  useLayoutEffect(() => animateAbout(root.current), []);
  return (
    <div ref={root}>
        <section className="page-hero" aria-labelledby="pg-h">
          <div className="wrap">
            <p className="chapter">About us</p>
            <h1 id="pg-h">The company behind your camp laundry.</h1>
            <p className="lede">Who we are, where we started, what we believe in, and the people building Laundry Base.</p>
            <div className="jump"><a href="#about">About</a><a href="#mission">Mission and vision</a><a href="#history">History</a><a href="#founder">Founder</a><a href="#team">Team</a><a href="#cat">CAT</a><a href="#camps">For camp officials</a></div>
          </div>
          <svg className="hero-deco" viewBox="0 0 360 240" aria-hidden="true"><path className="rope" d="M-20 30 Q180 60 380 30" /><use href="#g-polo" x="120" y="36" width="120" height="126" /><use href="#g-peg" x="152" y="40" width="12" height="32" /><use href="#g-peg" x="200" y="42" width="12" height="32" /></svg>
        </section>
        {/* About */}
        <section className="about" id="about" aria-labelledby="ab-title">
          <div className="wrap about-in">
            <div className="about-copy">
              <p className="chapter">About Laundry Base</p>
              <h2 id="ab-title">A subscription company for everyday essentials.</h2>
              <p>Laundry Base is a Nigerian subscription-based laundry and lifestyle services company, established in 2019 at Bowen University, Iwo, Osun State. It was created to make essential everyday services more accessible, affordable, convenient and professionally managed.</p>
              <p>Instead of relying only on one-off payments, customers pay for structured packages. What began as a campus laundry subscription grew into a multi-location operation built on partnerships, neighbourhood collection points, digital payments and recurring subscriptions. The same model has also been explored in grooming and mobility.</p>
              <div className="figures">
                <div><b>2019</b><span>Founded at Bowen University</span></div>
                <div><b>7+</b><span>Outlets in Lagos</span></div>
                <div><b>3,000+</b><span>Customers in Lagos</span></div>
              </div>
              <p className="reported" style={{margin: "0"}}>Lagos figures are as reported by the founder.</p>
            </div>
            <ul className="model" aria-label="How Laundry Base works as a business">
              <li><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" /><path d="M18 3v4h-4M6 21v-4h4" /></svg><div><b>Subscription services</b><span>Recurring packages for laundry and other essential services.</span></div></li>
              <li><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="3" /><path d="M10.5 18.5h3" /></svg><div><b>Technology</b><span>Digital tools for registration, payments, subscription management and service coordination.</span></div></li>
              <li><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg><div><b>Service close to customers</b><span>Outlets, collection points and operating partnerships located near the people we serve.</span></div></li>
              <li><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" /></svg><div><b>Institutional partnerships</b><span>Collaboration with universities, government institutions and corporate organisations, including a proposed NYSC partnership.</span></div></li>
              <li><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3 2 8l10 5 10-5-10-5Z" /><path d="M6 10.5V16c3.5 2.5 8.5 2.5 12 0v-5.5" /></svg><div><b>Skills and enterprise</b><span>Practical training, and a pathway for qualified participants to establish businesses.</span></div></li>
            </ul>
          </div>
        </section>
        {/* Mission, vision, values */}
        <section className="mission" id="mission" aria-labelledby="mv-title">
          <div className="wrap">
            <div style={{display: "grid", gap: "20px"}}>
              <p className="chapter">Mission and vision</p>
              <h2 id="mv-title">What we’re building, and why.</h2>
            </div>
            <div className="statements">
              <div className="statement">
                <h3><svg width="20" height="20" viewBox="-50 -50 100 100" aria-hidden="true"><use href="#bub" x="-50" y="-50" width="100" height="100" /></svg>Our mission</h3>
                <p>To make essential everyday services accessible, affordable and convenient through innovative subscription-based business models, while creating sustainable employment, practical skills development and entrepreneurship opportunities for individuals and communities.</p>
              </div>
              <div className="statement">
                <h3><svg width="20" height="20" viewBox="-50 -50 100 100" aria-hidden="true"><use href="#bub" x="-50" y="-50" width="100" height="100" /></svg>Our vision</h3>
                <p>To become a leading African subscription services and business development company, transforming everyday essential services into scalable business opportunities and empowering a new generation of entrepreneurs through technology, innovation and practical enterprise development.</p>
              </div>
            </div>
            <div className="values-head"><h3>Our core values</h3></div>
            <ul className="values">
              <li><b>Innovation</b><span>We continuously develop better ways to deliver everyday services.</span></li>
              <li><b>Convenience</b><span>We make essential services easier to access through subscriptions and technology.</span></li>
              <li><b>Affordability</b><span>We seek to create predictable and manageable service costs.</span></li>
              <li><b>Excellence</b><span>We aim for professional standards and dependable service delivery.</span></li>
              <li><b>Empowerment</b><span>We equip people with practical skills and pathways to opportunity.</span></li>
              <li><b>Entrepreneurship</b><span>We encourage business ownership, initiative and economic independence.</span></li>
              <li><b>Sustainability</b><span>We build models designed for long-term value, jobs and community impact.</span></li>
            </ul>
          </div>
        </section>
        {/* 7: story */}
        <section className="story" id="history" aria-labelledby="st-title">
          <div className="wrap">
            <div style={{display: "grid", gap: "20px"}}>
              <p className="chapter">Our story</p>
              <h2 id="st-title">Subscription laundry since 2019.</h2>
            </div>
            <div className="story-line">
              <svg className="rope2" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true"><path className="rope" d="M0 8 Q500 40 1000 8" /></svg>
              <ol className="pegs">
                <li><svg width="16" height="42" viewBox="0 0 24 64" aria-hidden="true"><use href="#g-peg" /></svg><div className="card"><b>2019</b><p>Started at Bowen University, Iwo, with laundry subscriptions covering a whole academic semester.</p></div></li>
                <li><svg width="16" height="42" viewBox="0 0 24 64" aria-hidden="true"><use href="#g-peg" /></svg><div className="card"><b>2020–21</b><p>When COVID-19 closed campuses, we moved to Ibadan and used about four Alpha Photos offices as collection points for monthly subscriptions.</p></div></li>
                <li><svg width="16" height="42" viewBox="0 0 24 64" aria-hidden="true"><use href="#g-peg" /></svg><div className="card"><b>Lagos</b><p>A mobile app for registration and payments, more than seven outlets, over 3,000 customers, and about 70% of immigration officers at the port.</p></div></li>
                <li className="next"><svg width="16" height="42" viewBox="0 0 24 64" aria-hidden="true"><use href="#g-peg" /></svg><div className="card"><b>Next</b><p>A proposed camp laundry service and Academy for NYSC corps members, starting with a pilot.</p></div></li>
              </ol>
            </div>
            <p className="reported">Customer, outlet and institutional figures are as reported by the founder.</p>
          </div>
        </section>
        {/* Founder */}
        <section className="founder" id="founder" aria-labelledby="fd-title">
          <div className="wrap founder-in">
            <figure className="portrait" style={{margin: "0"}}>
              <svg width="20" height="52" viewBox="0 0 24 64" aria-hidden="true"><use href="#g-peg" /></svg>
              <div className="frame">
                <div className="ph" role="img" aria-label="Placeholder for a photo of Olujimi Fadugba">
                  <svg width="45%" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="44" r="22" className="c-fill c-line" /><path className="c-fill c-line" d="M18 118 C20 86 38 72 60 72 C82 72 100 86 102 118 Z" /><path className="c-soft" d="M48 74 L60 92 L72 74" /></svg>
                </div>
                <figcaption>[Founder photo]</figcaption>
              </div>
            </figure>
            <div className="founder-copy">
              <p className="chapter">Founder</p>
              <h2 id="fd-title">Olujimi Fadugba</h2>
              <p className="role">Founder, Laundry Base</p>
              <p className="bio">Olujimi Fadugba is an entrepreneur and business model developer whose work focuses on identifying everyday problems and building structured commercial solutions around them.</p>
              <p className="bio">His experience covers subscription-based service models, strategic operating partnerships, technology in service delivery, and opportunities across laundry, grooming and mobility. He also established MovePass Mobility in Lagos, a subscription-based transportation company, before handing it over to its co-founders.</p>
              <dl className="facts">
                <div><dt>Education</dt><dd>Bowen University, Iwo. Bachelor’s degree in Sociology, 2012</dd></div>
                <div><dt>Founded</dt><dd>Laundry Base, 2019</dd></div>
                <div><dt>Also built</dt><dd>MovePass Mobility, Lagos</dd></div>
              </dl>
              <blockquote className="principle">
                <p>“Build a service that solves a real problem. Develop a system that can grow. Create opportunities for others to participate in that growth.”</p>
                <footer>The founder’s principle</footer>
              </blockquote>
            </div>
          </div>
        </section>
        {/* Team */}
        <section className="team" id="team" aria-labelledby="tm-title">
          <div className="wrap">
            <div style={{display: "grid", gap: "20px"}}>
              <p className="chapter">Our team</p>
              <h2 id="tm-title">The people behind Laundry Base.</h2>
            </div>
            <div className="story-line">
              <svg className="rope2" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true"><path className="rope" d="M0 8 Q500 40 1000 8" /></svg>
              <ul className="pegs team-pegs">
                <li><svg width="16" height="42" viewBox="0 0 24 64" aria-hidden="true"><use href="#g-peg" /></svg><div className="card"><div className="avatar" role="img" aria-label="Photo placeholder"><svg width="40%" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="44" r="22" className="c-fill c-line" /><path className="c-fill c-line" d="M18 118 C20 86 38 72 60 72 C82 72 100 86 102 118 Z" /></svg></div><b>Olujimi Fadugba</b><span className="role">Founder</span><span className="bio">Founded Laundry Base in 2019 at Bowen University, Iwo.</span></div></li>
                <li><svg width="16" height="42" viewBox="0 0 24 64" aria-hidden="true"><use href="#g-peg" /></svg><div className="card"><div className="avatar" role="img" aria-label="Photo placeholder"><svg width="40%" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="44" r="22" className="c-fill c-line" /><path className="c-fill c-line" d="M18 118 C20 86 38 72 60 72 C82 72 100 86 102 118 Z" /></svg></div><b>[Staff member name]</b><span className="role">[Role]</span><span className="bio">[Short profile]</span></div></li>
                <li><svg width="16" height="42" viewBox="0 0 24 64" aria-hidden="true"><use href="#g-peg" /></svg><div className="card"><div className="avatar" role="img" aria-label="Photo placeholder"><svg width="40%" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="44" r="22" className="c-fill c-line" /><path className="c-fill c-line" d="M18 118 C20 86 38 72 60 72 C82 72 100 86 102 118 Z" /></svg></div><b>[Staff member name]</b><span className="role">[Role]</span><span className="bio">[Short profile]</span></div></li>
                <li><svg width="16" height="42" viewBox="0 0 24 64" aria-hidden="true"><use href="#g-peg" /></svg><div className="card"><div className="avatar" role="img" aria-label="Photo placeholder"><svg width="40%" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="44" r="22" className="c-fill c-line" /><path className="c-fill c-line" d="M18 118 C20 86 38 72 60 72 C82 72 100 86 102 118 Z" /></svg></div><b>[Staff member name]</b><span className="role">[Role]</span><span className="bio">[Short profile]</span></div></li>
              </ul>
            </div>
            <p className="team-note">[Staff names, roles, photos and profiles to be supplied by Laundry Base.]</p>
          </div>
        </section>

        {/* CAT */}
        <section className="team cat" id="cat" aria-labelledby="cat-title">
          <div className="wrap">
            <div style={{display: "grid", gap: "20px"}}>
              <p className="chapter">Powered by</p>
              <h2 id="cat-title">Creation Analyst Team (CAT).</h2>
            </div>
            <div className="story-line">
              <svg className="rope2" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true"><path className="rope" d="M0 8 Q500 40 1000 8" /></svg>
              <ul className="pegs team-pegs">
                <li><svg width="16" height="42" viewBox="0 0 24 64" aria-hidden="true"><use href="#g-peg" /></svg><div className="card"><div className="avatar" role="img" aria-label="Photo placeholder"><svg width="40%" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="44" r="22" className="c-fill c-line" /><path className="c-fill c-line" d="M18 118 C20 86 38 72 60 72 C82 72 100 86 102 118 Z" /></svg></div><b>[Name]</b><span className="role">Business Development Manager (BDM)</span><span className="bio">[Short profile]</span></div></li>
                <li><svg width="16" height="42" viewBox="0 0 24 64" aria-hidden="true"><use href="#g-peg" /></svg><div className="card"><div className="avatar" role="img" aria-label="Photo placeholder"><svg width="40%" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="44" r="22" className="c-fill c-line" /><path className="c-fill c-line" d="M18 118 C20 86 38 72 60 72 C82 72 100 86 102 118 Z" /></svg></div><b>Zacchaeus Ola Christopher</b><span className="role">[Role]</span><span className="bio">[Short profile]</span></div></li>
                <li><svg width="16" height="42" viewBox="0 0 24 64" aria-hidden="true"><use href="#g-peg" /></svg><div className="card"><div className="avatar" role="img" aria-label="Photo placeholder"><svg width="40%" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="44" r="22" className="c-fill c-line" /><path className="c-fill c-line" d="M18 118 C20 86 38 72 60 72 C82 72 100 86 102 118 Z" /></svg></div><b>Demola [Surname]</b><span className="role">[Role]</span><span className="bio">[Short profile]</span></div></li>
                <li><svg width="16" height="42" viewBox="0 0 24 64" aria-hidden="true"><use href="#g-peg" /></svg><div className="card"><div className="avatar" role="img" aria-label="Photo placeholder"><svg width="40%" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="44" r="22" className="c-fill c-line" /><path className="c-fill c-line" d="M18 118 C20 86 38 72 60 72 C82 72 100 86 102 118 Z" /></svg></div><b>Favor [Surname]</b><span className="role">[Role]</span><span className="bio">[Short profile]</span></div></li>
              </ul>
            </div>
            <p className="team-note">[Photos and profiles to be supplied.]</p>
          </div>
        </section>
        {/* 8: camps */}
        <section className="camps" id="camps" aria-labelledby="cp-title">
          <div className="wrap camps-in">
            <div style={{display: "grid", gap: "22px", alignContent: "start"}}>
              <p className="chapter">For NYSC camp officials</p>
              <h2 id="cp-title">A controlled pilot, at one camp you choose.</h2>
              <p className="capacity">2,000–2,500</p>
              <p className="lede">corps members per camp is the planned capacity. Final capacity is set once the camp population and facilities are confirmed, and everything runs inside camp rules, approved hours and security requirements.</p>
              <ul className="safeguards">
                <li>A daily intake cap based on actual washing, drying, staffing and storage capacity</li>
                <li>Order tags and a manifest so items don’t get mixed up</li>
                <li>Each customer’s garments packed separately after processing</li>
                <li>A lost or damaged item process agreed before launch</li>
                <li>Staff identification and screening, subject to NYSC approval</li>
              </ul>
              <div><a className="btn" href="/contact#partner">Request a presentation</a></div>
            </div>
            <ol className="phases" aria-label="Pilot phases">
              <li><b>Consultation</b><span>Confirm NYSC requirements, camp suitability, scope, approvals and contacts.</span></li>
              <li><b>Design</b><span>Agree packages, pricing, capacity, logistics, training content and safety procedures.</span></li>
              <li><b>Mobilisation</b><span>Set up approved collection points, brief staff and put operating controls in place.</span></li>
              <li><b>Pilot delivery</b><span>Run the laundry service and scheduled training through the three-week camp.</span></li>
              <li><b>Review</b><span>Report on service, feedback, incidents and training, and agree next steps.</span></li>
            </ol>
          </div>
        </section>

    </div>
  );
}
