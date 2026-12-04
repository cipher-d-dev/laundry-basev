import { useLayoutEffect, useRef } from "react";
import { AcademyForm } from "../components/Forms.jsx";
import { animateAcademy } from "../lib/animations.js";

export default function Academy() {
  const root = useRef(null);
  useLayoutEffect(() => animateAcademy(root.current), []);
  return (
    <div ref={root}>
        <section className="page-hero" aria-labelledby="pg-h">
          <div className="wrap">
            <p className="chapter">Laundry Base Academy</p>
            <h1 id="pg-h">Learn the trade. Then, if you choose, build a business.</h1>
            <p className="lede">The Academy is an introductory practical programme for corps members who want to learn how a real laundry service runs, from garment care to customers, costs and leadership. Sessions fit the camp timetable and take place only at times and places NYSC approves.</p>
            <div className="glance">
              <div><b>Voluntary</b><span>Open to interested corps members</span></div>
              <div><b>No subscription needed</b><span>You don’t have to use the laundry service to join</span></div>
              <div><b>No investment required</b><span>Nobody pays to take part in the introductory training</span></div>
              <div><b>An optional next step</b><span>A post-camp enterprise pathway for selected participants</span></div>
            </div>
            <div className="jump"><a href="#journey">The journey</a><a href="#how">How it works</a><a href="#departments">Departments</a><a href="#pathway">Enterprise pathway</a><a href="#register">Register interest</a></div>
          </div>
        </section>

        <section className="ac-sec" id="journey" aria-labelledby="jr-h">
          <div className="wrap">
            <div className="ac-head">
              <p className="chapter">The journey</p>
              <h2 id="jr-h">Four stages, from your first session to your own business.</h2>
              <p className="lede">Learning, demonstration and assessment happen during camp. Setting up and growing a business is an optional path after camp, for participants who are selected and ready.</p>
            </div>
            <div className="rail">
              <ol className="cards">
                <li><svg width="120" height="62" viewBox="0 0 200 104" aria-hidden="true"><use href="#g-hanger" /></svg><div className="tag"><em></em><h3>Learn</h3><p>Practical training in laundry operations and customer service.</p></div></li>
                <li><svg width="120" height="62" viewBox="0 0 200 104" aria-hidden="true"><use href="#g-hanger" /></svg><div className="tag"><em></em><h3>Demonstrate</h3><p>An assessment of your practical skills and business readiness.</p></div></li>
                <li><svg width="120" height="62" viewBox="0 0 200 104" aria-hidden="true"><use href="#g-hanger" /></svg><div className="tag"><em></em><h3>Establish</h3><p>Support to set up a laundry business under agreed terms.</p></div></li>
                <li><svg width="120" height="62" viewBox="0 0 200 104" aria-hidden="true"><use href="#g-hanger" /></svg><div className="tag"><em></em><h3>Grow</h3><p>Supervision, leadership support and business development.</p></div></li>
              </ol>
            </div>
          </div>
        </section>

        <section className="ac-sec" id="how" aria-labelledby="hw-h" style={{background: "var(--mist)"}}>
          <div className="wrap">
            <div className="ac-head">
              <p className="chapter">During camp</p>
              <h2 id="hw-h">How the Academy works in camp.</h2>
            </div>
            <ol className="steps-v">
              <li><b>Register your interest</b><span>Tell us you’d like to take part, in the CorpsConnect app or using the form on this page. Taking part is entirely voluntary.</span></li>
              <li><b>Choose a department</b><span>Pick the area you want to focus on, from laundry fundamentals to leadership.</span></li>
              <li><b>Get approved</b><span>We review your request and notify you when your place is approved, with the session times set with camp management.</span></li>
              <li><b>Learn by doing</b><span>Short explanations, then demonstrations and supervised practice in small groups, with simple workbooks and checklists.</span></li>
              <li><b>Show what you’ve learnt</b><span>A practical skills demonstration, with attendance and participation recorded with your consent. More detailed training and assessment can continue after camp.</span></li>
            </ol>
            <div className="approach">
              <div><b>Small groups</b><span>So everyone handles equipment safely and takes a real part.</span></div>
              <div><b>Hands-on practice</b><span>Every module ends with something practical you produce yourself.</span></div>
              <div><b>Fits the camp timetable</b><span>Sessions never interfere with mandatory NYSC programmes or camp routines.</span></div>
              <div><b>Completion acknowledgement</b><span>Offered only if NYSC approves the programme, assessment and certificate wording.</span></div>
            </div>
          </div>
        </section>

        <section className="ac-sec" id="departments" aria-labelledby="dp-h">
          <div className="wrap">
            <div className="ac-head">
              <p className="chapter">Departments</p>
              <h2 id="dp-h">Seven departments to choose from.</h2>
              <p className="lede">Each department covers one part of running a laundry business, and ends with a practical piece of work.</p>
            </div>
            <ul className="depts">
              <li><div className="dh"><i><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8h14M5 12h10M5 16h6" /></svg></i><b>Laundry fundamentals</b></div><p>Fabric categories, colour sorting, care labels, stain awareness and garment handling.</p><p className="out"><strong>Practical output:</strong> Sort a mixed batch correctly.</p></li>
              <li><div className="dh"><i><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 9l3 12h12l3-12M3 9q2.25-2 4.5 0t4.5 0 4.5 0 4.5 0" /></svg></i><b>Washing and finishing</b></div><p>Machine use, wash cycles, drying, ironing, folding and quality checks.</p><p className="out"><strong>Practical output:</strong> Complete a supervised process demonstration.</p></li>
              <li><div className="dh"><i><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Z" /><path d="m9 12 2 2 4-4" /></svg></i><b>Hygiene and safety</b></div><p>Personal hygiene, chemical handling, electrical safety, lifting and safe work areas.</p><p className="out"><strong>Practical output:</strong> Apply a basic safety checklist.</p></li>
              <li><div className="dh"><i><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8L3 12Z" /><circle cx="7.5" cy="8" r="1.5" /></svg></i><b>Customer experience</b></div><p>Intake, item counting, tagging, customer communication and complaint handling.</p><p className="out"><strong>Practical output:</strong> Complete a sample customer order record.</p></li>
              <li><div className="dh"><i><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 7h8M8 11h2M12 11h2M8 15h2M12 15h2M16 11v4" /></svg></i><b>Business basics</b></div><p>Pricing, costs, sales, cash records, stock control and daily reconciliation.</p><p className="out"><strong>Practical output:</strong> Prepare a simple cost and sales sheet.</p></li>
              <li><div className="dh"><i><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1ZM17 9a4 4 0 0 1 0 6" /></svg></i><b>Marketing and growth</b></div><p>Local marketing, referrals, retention, digital payments and subscription packages.</p><p className="out"><strong>Practical output:</strong> Draft a simple customer acquisition plan.</p></li>
              <li><div className="dh"><i><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 14.5c3 0 5 2 5 5" /></svg></i><b>Leadership</b></div><p>Team roles, scheduling, supervision, accountability and service standards.</p><p className="out"><strong>Practical output:</strong> Prepare a simple daily operations roster.</p></li>
            </ul>
          </div>
        </section>

        <section className="pathway" id="pathway" aria-labelledby="pw-h">
          <div className="wrap">
            <div className="ac-head">
              <p className="chapter">After camp</p>
              <h2 id="pw-h">The enterprise pathway.</h2>
              <p className="lede">For participants who complete the training and want to explore running a laundry business. It’s a proposed business development programme, not an automatic entitlement or a guaranteed business.</p>
            </div>
            <ol className="stages-p">
              <li><div><b>Expression of interest</b><span>A post-camp information session explaining the possible business models and what each involves.</span></div><div><em>What shows you’re ready</em><span>A voluntary application and informed interest.</span></div></li>
              <li><div><b>Assessment</b><span>A review of your practical skills, reliability, customer service and basic business understanding.</span></div><div><em>What shows you’re ready</em><span>A skills demonstration and a simple business exercise.</span></div></li>
              <li><div><b>Business planning</b><span>Support to assess neighbourhood demand, pricing, start-up needs and basic cash flow.</span></div><div><em>What shows you’re ready</em><span>A simple business plan and cost estimate.</span></div></li>
              <li><div><b>Setup decision</b><span>Where suitable and feasible, a discussion of equipment, location, branding, operating systems and funding.</span></div><div><em>What shows you’re ready</em><span>A signed agreement and confirmed resources.</span></div></li>
              <li><div><b>Launch and supervision</b><span>Operational mentoring, service standards, reporting and periodic performance reviews.</span></div><div><em>What shows you’re ready</em><span>Operating records and agreed performance checks.</span></div></li>
            </ol>
            <h3 style={{marginTop: "72px", fontSize: "clamp(26px,3vw,36px)", fontWeight: "700", letterSpacing: "-0.04em"}}>Possible business models</h3>
            <div className="models">
              <div><b>Independent setup with support</b><span>You own and run a separate business, and can buy optional support services from Laundry Base.</span></div>
              <div><b>Managed or licensed model</b><span>You operate under documented Laundry Base brand, quality and operating standards, under a suitable legal agreement.</span></div>
              <div><b>Franchise-style model</b><span>A more formal arrangement with defined fees, rights, training, support, territory and performance obligations, only after legal and commercial review.</span></div>
            </div>
          </div>
        </section>

        <section className="ac-sec" aria-labelledby="gk-h">
          <div className="wrap">
            <div className="ac-head">
              <p className="chapter">Good to know</p>
              <h2 id="gk-h">Clear terms, from day one.</h2>
            </div>
            <ul className="knows">
              <li>Taking part in the Academy is voluntary and never a condition of any NYSC activity.</li>
              <li>You don’t need a laundry subscription, and nobody is required to invest to join the introductory training.</li>
              <li>The enterprise pathway depends on selection, due diligence, written terms and available resources. No business is promised.</li>
              <li>Any equipment financing, repayment, revenue share, franchise fee, brand licence, territory or supervision arrangement is disclosed and documented separately.</li>
              <li>You’re free to decline the enterprise pathway at any stage, without penalty.</li>
            </ul>
          </div>
        </section>

        <section className="ac-sec" id="register" aria-labelledby="rg-h" style={{background: "var(--mist)"}}>
          <div className="wrap reg">
            <div className="ac-head" style={{alignContent: "start"}}>
              <p className="chapter">Register interest</p>
              <h2 id="rg-h">Want to join the Academy?</h2>
              <p className="lede">Choose a department and send your details. You’ll be notified once your place is approved.</p>
            </div>
            <AcademyForm />
          </div>
        </section>

        <section className="faq" aria-labelledby="afq-h">
          <div className="wrap faq-in">
            <h2 id="afq-h">Academy questions</h2>
            <div style={{marginTop: "32px"}}>
              <details open><summary>Do I need to subscribe to the laundry service to join?</summary><p>No. The Academy is separate from the laundry subscription, and joining is voluntary.</p></details>
              <details><summary>Does it cost anything?</summary><p>No participant is required to pay or invest to take part in the introductory training.</p></details>
              <details><summary>When do sessions hold?</summary><p>Only at times and in places approved by NYSC and camp management. Sessions never interfere with mandatory NYSC programmes.</p></details>
              <details><summary>Will I get a certificate?</summary><p>A completion acknowledgement may be offered, but only if NYSC approves the programme, the assessment and the certificate wording.</p></details>
              <details><summary>Is a business guaranteed after camp?</summary><p>No. The enterprise pathway is optional and depends on selection, readiness, written terms and available resources.</p></details>
            </div>
          </div>
        </section>

    </div>
  );
}
