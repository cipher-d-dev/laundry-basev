import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <nav className="foot-nav" aria-label="Footer">
          <Link to="/">Home</Link><Link to="/about">About</Link><Link to="/about#mission">Mission and vision</Link>
          <Link to="/about#history">History</Link><Link to="/about#founder">Founder</Link><Link to="/about#team">Team</Link>
          <Link to="/camp">Camp service</Link><Link to="/academy">Academy</Link><Link to="/contact">Contact</Link>
        </nav>
        <div className="label">
          <div className="care" aria-hidden="true">
            <svg width="28" height="28"><use href="#i-tub" /></svg><svg width="28" height="28"><use href="#i-nobleach" /></svg>
            <svg width="28" height="28"><use href="#i-dry" /></svg><svg width="28" height="28"><use href="#i-iron" /></svg>
          </div>
          <p className="name">laundry base</p>
          <p className="motto">Subscription services. Practical skills. Sustainable enterprise.</p>
          <address>
            <span>Founded by Olujimi Fadugba in 2019</span>
            <span>12, Golf Road, Lakowe, Lagos State, Nigeria</span>
            <span>08145513893 · info@laundrybase.com</span>
          </address>
        </div>
        <p className="legal">CorpsConnect and the camp service, training and enterprise pathway are proposals for discussion with NYSC. They are not endorsed or approved by NYSC, and will start only with written authorisation and agreed terms.</p>
      </div>
    </footer>
  );
}
