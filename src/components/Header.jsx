import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const NAV = [
  ["/", "Home"],
  ["/about", "About"],
  ["/camp", "Camp service"],
  ["/academy", "Academy"],
  ["/contact", "Contact"]
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const { pathname, hash } = useLocation();

  useEffect(() => setOpen(false), [pathname, hash]);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(1, window.scrollY / h) : 0);
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <header className={"top" + (open ? " open" : "")}>
      <div className="wrap">
        <Link className="brand" to="/" aria-label="Laundry Base CorpsConnect, home">
          <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
            <circle cx="15" cy="19" r="12.5" fill="#fff" stroke="url(#film)" strokeWidth="2" />
            <ellipse cx="10.5" cy="13.5" rx="3.2" ry="1.7" transform="rotate(-35 10.5 13.5)" fill="#14336E" />
            <circle cx="29" cy="6" r="3.6" fill="#fff" stroke="url(#film)" strokeWidth="1.6" />
          </svg>
          <b>laundry base</b><span>CorpsConnect</span>
        </Link>
        <button className="menu-btn" type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        <nav aria-label="Main">
          {NAV.map(([to, label]) => (
            <NavLink key={to} to={to} end>{label}</NavLink>
          ))}
          <Link className="btn small" to="/camp#package">Get camp laundry</Link>
          <Link className="btn small menu-only ghost" to="/academy#register">Join skill training</Link>
          <Link className="btn small menu-only ghost" to="/contact#partner">Partner with us</Link>
        </nav>
      </div>
      <div className="thread" aria-hidden="true"><i style={{ width: progress * 100 + "%" }} /></div>
    </header>
  );
}
