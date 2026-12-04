import { useLayoutEffect, useRef } from "react";
import { ContactForm, PartnerForm } from "../components/Forms.jsx";
import { animateContact } from "../lib/animations.js";

export default function Contact() {
  const root = useRef(null);
  useLayoutEffect(() => animateContact(root.current), []);
  return (
    <div ref={root}>
        <section className="page-hero" aria-labelledby="pg-h">
          <div className="wrap">
            <p className="chapter">Contact</p>
            <h1 id="pg-h">Get in touch.</h1>
            <p className="lede">Questions about the camp laundry service, the Academy or a partnership? Reach the Laundry Base head office.</p>
            <div className="jump"><a href="#contact">Send a message</a><a href="#partner">Partnership enquiries</a></div>
          </div>
        </section>
        <section className="contact" id="contact" aria-label="Contact details and message form" style={{borderTop: "0"}}>
          <div className="wrap contact-in">
            <div className="contact-copy">
              <dl className="reach">
                <div><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg><dt>Head office</dt><dd>12, Golf Road, Lakowe, Lagos State, Nigeria</dd></div>
                <div><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" /></svg><dt>Phone</dt><dd>08145513893</dd></div>
                <div><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg><dt>Email</dt><dd>info@laundrybase.com</dd></div>
                <div><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg><dt>Office hours</dt><dd>[Office hours]</dd></div>
              </dl>
            </div>
            <ContactForm />
          </div>
        </section>

        <section className="contact partner-sec" id="partner" aria-labelledby="pf-title">
          <div className="wrap contact-in">
            <div className="contact-copy">
              <p className="chapter">Partner with us</p>
              <h2 id="pf-title">Partnership enquiries.</h2>
              <p className="lede">For camp officials, laundry operators and organisations. Tell us who you are and what you have in mind, and the Laundry Base team will get back to you.</p>
              <ul className="audiences">
                <li><b>Camp officials</b><span>The camp service, the Academy, or a presentation of the pilot.</span></li>
                <li><b>Laundry operators</b><span>Collection, processing, training or service standards.</span></li>
                <li><b>Organisations</b><span>Subscription laundry or skills programmes for your people.</span></li>
              </ul>
            </div>
            <PartnerForm />
          </div>
        </section>

    </div>
  );
}
