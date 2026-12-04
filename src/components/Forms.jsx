import { useState } from "react";

const okReach = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || v.replace(/\D/g, "").length >= 10;
const first = name => name.trim().split(" ")[0];

/* Shared form behaviour: fields, per-field error messages, and an honest result line.
   These forms are not connected to an inbox yet; the result says so. */
function useForm(initial, validate) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const bind = name => ({ id: name, value: values[name], onChange: e => setValues(v => ({ ...v, [name]: e.target.value })) });
  const submit = e => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setDone(Object.values(errs).every(x => !x));
  };
  return { values, errors, done, bind, submit };
}

function Field({ id, label, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error !== undefined && <p className="err" aria-live="polite">{error}</p>}
    </div>
  );
}

export function ContactForm() {
  const f = useForm({ "cf-name": "", "cf-reach": "", "cf-who": "Corps member", "cf-msg": "" }, v => ({
    "cf-name": v["cf-name"].trim() ? "" : "Enter your name.",
    "cf-reach": okReach(v["cf-reach"].trim()) ? "" : "Enter a phone number or an email address we can reply to.",
    "cf-msg": v["cf-msg"].trim().length >= 5 ? "" : "Write a short message so we know how to help."
  }));
  return (
    <form className="form" noValidate onSubmit={f.submit}>
      <h3>Send us a message</h3>
      <Field id="cf-name" label="Your name" error={f.errors["cf-name"] || ""}><input {...f.bind("cf-name")} autoComplete="name" /></Field>
      <Field id="cf-reach" label="Phone number or email" error={f.errors["cf-reach"] || ""}><input {...f.bind("cf-reach")} autoComplete="email" /></Field>
      <Field id="cf-who" label="I am a">
        <select {...f.bind("cf-who")}><option>Corps member</option><option>Camp official</option><option>Partner or organisation</option><option>Other</option></select>
      </Field>
      <Field id="cf-msg" label="Message" error={f.errors["cf-msg"] || ""}><textarea {...f.bind("cf-msg")} /></Field>
      <div><button className="btn" type="submit">Send message</button></div>
      <p className="form-out" aria-live="polite">{f.done && <><b>Thanks, {first(f.values["cf-name"])}. </b>This preview doesn’t send messages yet. On the live site, your message goes straight to the Laundry Base team.</>}</p>
    </form>
  );
}

export function PartnerForm() {
  const f = useForm({ "pf-name": "", "pf-org": "", "pf-type": "Camp official", "pf-reach": "", "pf-msg": "" }, v => ({
    "pf-name": v["pf-name"].trim() ? "" : "Enter your name.",
    "pf-org": v["pf-org"].trim() ? "" : "Enter your organisation, or your camp’s name.",
    "pf-reach": okReach(v["pf-reach"].trim()) ? "" : "Enter a phone number or an email address we can reply to.",
    "pf-msg": v["pf-msg"].trim().length >= 5 ? "" : "Tell us briefly what you’d like to discuss."
  }));
  return (
    <form className="form" noValidate onSubmit={f.submit}>
      <h3>Send a partnership enquiry</h3>
      <Field id="pf-name" label="Your name" error={f.errors["pf-name"] || ""}><input {...f.bind("pf-name")} autoComplete="name" /></Field>
      <Field id="pf-org" label="Organisation" error={f.errors["pf-org"] || ""}><input {...f.bind("pf-org")} autoComplete="organization" /></Field>
      <Field id="pf-type" label="I am a">
        <select {...f.bind("pf-type")}><option>Camp official</option><option>Laundry operator</option><option>Organisation or institution</option><option>Other</option></select>
      </Field>
      <Field id="pf-reach" label="Phone number or email" error={f.errors["pf-reach"] || ""}><input {...f.bind("pf-reach")} autoComplete="email" /></Field>
      <Field id="pf-msg" label="What would you like to discuss?" error={f.errors["pf-msg"] || ""}><textarea {...f.bind("pf-msg")} /></Field>
      <div><button className="btn" type="submit">Send enquiry</button></div>
      <p className="form-out" aria-live="polite">{f.done && <><b>Thanks, {first(f.values["pf-name"])}. </b>This preview doesn’t send enquiries yet. On the live site, your enquiry goes straight to the Laundry Base team.</>}</p>
    </form>
  );
}

export const DEPARTMENTS = ["Laundry fundamentals", "Washing and finishing", "Hygiene and safety", "Customer experience", "Business basics", "Marketing and growth", "Leadership"];

export function AcademyForm() {
  const f = useForm({ "ac-name": "", "ac-code": "", "ac-phone": "", "ac-dept": "" }, v => ({
    "ac-name": v["ac-name"].trim() ? "" : "Enter your full name.",
    "ac-code": /^[A-Z]{2}\/\d{2}[A-C]\/\d{3,5}$/i.test(v["ac-code"].trim()) ? "" : "Enter your state code as it appears on your call-up letter, for example LA/26B/1234.",
    "ac-phone": v["ac-phone"].replace(/\D/g, "").length >= 10 ? "" : "Enter a phone number we can reach you on.",
    "ac-dept": v["ac-dept"] ? "" : "Choose the department you’d like to join."
  }));
  return (
    <form className="form" noValidate onSubmit={f.submit} style={{ background: "var(--paper)" }}>
      <Field id="ac-name" label="Full name" error={f.errors["ac-name"] || ""}><input {...f.bind("ac-name")} autoComplete="name" /></Field>
      <Field id="ac-code" label="State code" error={f.errors["ac-code"] || ""}><input {...f.bind("ac-code")} placeholder="e.g. LA/26B/1234" autoComplete="off" /></Field>
      <Field id="ac-phone" label="Phone number" error={f.errors["ac-phone"] || ""}><input {...f.bind("ac-phone")} type="tel" autoComplete="tel" /></Field>
      <Field id="ac-dept" label="Department" error={f.errors["ac-dept"] || ""}>
        <select {...f.bind("ac-dept")}><option value="">Choose a department</option>{DEPARTMENTS.map(d => <option key={d}>{d}</option>)}</select>
      </Field>
      <div><button className="btn" type="submit">Submit application</button></div>
      <p className="form-out" aria-live="polite">{f.done && <><b>Thanks, {first(f.values["ac-name"])}. </b>This preview doesn’t send applications yet. In the CorpsConnect app you’ll get a notification once your place in {f.values["ac-dept"]} is approved.</>}</p>
    </form>
  );
}
