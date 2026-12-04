import { useState } from "react";
import gsap from "gsap";
import { burst } from "../lib/burst.js";
import { motionOK } from "../lib/motion.js";

const Icon = ({ children }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const ICONS = {
  daily: <Icon><path d="M8 3 3 6l2 4 2-1v12h10V9l2 1 2-4-5-3c-.6 1.7-2 2.6-4 2.6S8.6 4.7 8 3Z" /></Icon>,
  sheet: <Icon><rect x="3" y="9" width="18" height="10" rx="2" /><rect x="5" y="5" width="14" height="6" rx="2" /></Icon>,
  towel: <Icon><rect x="6" y="3" width="12" height="18" rx="1.5" /><path d="M6 16h12M6 18h12" /></Icon>,
  khaki: <Icon><path d="M8 3 3 6v15h18V6l-5-3-4 4-4-4Z" /><path d="M12 7v14" /></Icon>
};
const ITEMS = [
  { key: "sheet", name: "Bedsheet", plural: "bedsheet washes", max: 3 },
  { key: "towel", name: "Towel", plural: "towel washes", max: 3 },
  { key: "khaki", name: "Khaki", plural: "khaki wash", max: 1 }
];
const NOTES = ["Sign up and start daily white collections", "Academy training sessions run this week", "Use your remaining included washes"];

export default function Planner() {
  const [plan, setPlan] = useState({ sheet: [3], towel: [10], khaki: [] });
  const [msg, setMsg] = useState("");

  const toggle = (it, day, btn) => {
    const days = plan[it.key];
    if (days.includes(day)) {
      setPlan({ ...plan, [it.key]: days.filter(d => d !== day) });
      setMsg("");
      burst(btn);
    } else if (days.length < it.max) {
      setPlan({ ...plan, [it.key]: [...days, day] });
      setMsg("");
      if (motionOK()) gsap.fromTo(btn, { scaleX: .25, scaleY: .25 }, { keyframes: [{ scaleX: 1.18, scaleY: .86, duration: .16, ease: "power2.out" }, { scaleX: .94, scaleY: 1.07, duration: .14 }, { scaleX: 1, scaleY: 1, duration: .5, ease: "elastic.out(1.1, .4)" }] });
    } else {
      setMsg(`All ${it.max} ${it.plural} are planned. Tap a planned day to move one.`);
    }
  };

  return (
    <div className="planner" aria-labelledby="pl-title">
      <div className="planner-top">
        <div>
          <h3 id="pl-title">Plan your three weeks</h3>
          <p>Your daily whites are covered every day. Tap a day to place your bedsheet, towel and khaki washes and see what’s left.</p>
        </div>
        <div className="tallies" aria-live="polite">
          {ITEMS.map(it => (
            <span className="tally" key={it.key}>{ICONS[it.key]}<b>{it.max - plan[it.key].length}</b> of {it.max} {it.plural} left to plan</span>
          ))}
        </div>
      </div>
      <div className="weeks">
        {[0, 1, 2].map(w => (
          <div className="week" key={w}>
            <div className="week-head"><b>Week {w + 1}</b><span>{NOTES[w]}</span></div>
            <div className="wk" role="group" aria-label={`Week ${w + 1}`}>
              <span />
              {[1, 2, 3, 4, 5, 6, 7].map(d => <span className="num" key={"n" + d}>{w * 7 + d}</span>)}
              <span className="ico" title="Daily white set">{ICONS.daily}</span>
              {[1, 2, 3, 4, 5, 6, 7].map(d => <span className="daily" key={"d" + d} role="img" aria-label={`Day ${w * 7 + d}: daily white set included`} />)}
              {ITEMS.map(it => [
                <span className="ico" title={it.name} key={it.key + "i"}>{ICONS[it.key]}</span>,
                ...[1, 2, 3, 4, 5, 6, 7].map(d => {
                  const day = w * 7 + d;
                  return (
                    <button key={it.key + day} type="button" className="slot" aria-label={`${it.name} wash on day ${day}`}
                      aria-pressed={plan[it.key].includes(day)} onClick={e => toggle(it, day, e.currentTarget)} />
                  );
                })
              ])}
            </div>
          </div>
        ))}
      </div>
      <p className="planner-msg" aria-live="polite">{msg}</p>
      <p className="fine">Daily white clothing means one white polo shirt and one pair of shorts per day, with one pair of socks in the same load. The khaki wash covers your khaki jacket and shirt. Service days, collection times and cut-offs are agreed with camp management. Items outside the package are only accepted when a separate price has been agreed and shown to you first.</p>
    </div>
  );
}
