import { useEffect, useLayoutEffect } from "react";
import { Routes, Route, useLocation, useNavigate, Link } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SvgDefs from "./components/SvgDefs.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Camp from "./pages/Camp.jsx";
import Academy from "./pages/Academy.jsx";
import Contact from "./pages/Contact.jsx";
import { motionOK } from "./lib/motion.js";

const TITLES = {
  "/": "Laundry Base CorpsConnect",
  "/about": "About Laundry Base",
  "/camp": "Camp Laundry Service",
  "/academy": "Laundry Base Academy",
  "/contact": "Contact Laundry Base"
};

const headerHeight = () => document.querySelector(".top")?.offsetHeight || 0;

export function scrollToId(id, smooth) {
  const t = id ? document.getElementById(id) : null;
  const y = t ? t.getBoundingClientRect().top + window.scrollY - headerHeight() : 0;
  window.scrollTo({ top: Math.max(0, y), behavior: smooth && motionOK() ? "smooth" : "instant" });
}

/* Opens each page at the top, or at a section when the link carries one (e.g. /camp#package). */
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  useLayoutEffect(() => {
    document.title = TITLES[pathname] || TITLES["/"];
    const top = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    top();
    const id = hash.slice(1);
    // Pinned scenes add space once they set up, so settle the position after they do.
    const timer = setTimeout(() => { ScrollTrigger.refresh(); if (id) scrollToId(id, false); else top(); }, 160);
    return () => clearTimeout(timer);
  }, [pathname, hash, key]);
  return null;
}

/* Plain <a> links in page content: route internal paths, scroll in-page anchors smoothly. */
function LinkRouter() {
  const navigate = useNavigate();
  useEffect(() => {
    const onClick = e => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest("a[href]");
      if (!a || a.target) return;
      const href = a.getAttribute("href");
      if (href.startsWith("#")) { e.preventDefault(); scrollToId(href.slice(1), true); }
      else if (href.startsWith("/")) { e.preventDefault(); navigate(href); }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [navigate]);
  return null;
}

function NotFound() {
  return (
    <section className="page-hero">
      <div className="wrap">
        <p className="chapter">Page not found</p>
        <h1>This page isn’t on the line.</h1>
        <p className="lede">The address may be mistyped, or the page has moved.</p>
        <div><Link className="btn" to="/">Go to the home page</Link></div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <SvgDefs />
      <ScrollManager />
      <LinkRouter />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/camp" element={<Camp />} />
          <Route path="/academy" element={<Academy />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
