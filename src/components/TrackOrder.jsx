import { useState } from "react";

const STAGES = ["counted and tagged", "sorted", "being washed", "drying and finishing", "packed and ready", "collected"];

function lookup(value) {
  const m = String(value).trim().toUpperCase().replace(/\s+/g, "").match(/^LB-?(\d{4})$/);
  if (!m) return { error: true };
  const code = "LB-" + m[1], st = parseInt(m[1], 10) % STAGES.length;
  const tail = st === 4 ? " Collect it free, or book hostel delivery for ₦200." : st === 5 ? "" : " Back within 48 hours of drop-off.";
  return { code, text: ` is ${STAGES[st]}.${tail} (Sample tracking.)` };
}

/* Sample order lookup. Live tracking will come from the CorpsConnect app. */
export default function TrackOrder() {
  const [value, setValue] = useState("LB-0248");
  const [result, setResult] = useState(() => lookup("LB-0248"));
  return (
    <>
      <form className="track" noValidate onSubmit={e => { e.preventDefault(); setResult(lookup(value)); }}>
        <label className="sr" htmlFor="ref">Order reference</label>
        <input id="ref" value={value} onChange={e => setValue(e.target.value)} autoComplete="off" spellCheck="false" />
        <button className="btn" type="submit">Track order</button>
      </form>
      <p className="track-out" aria-live="polite">
        {result.error
          ? <><b>We couldn’t find that reference. </b>Check the order reference on your receipt. It looks like LB-0248.</>
          : <><b>{result.code}</b>{result.text}</>}
      </p>
    </>
  );
}
