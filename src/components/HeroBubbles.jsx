import { useEffect, useRef } from "react";
import { initBubbles } from "../lib/bubbles.js";
import { motionOK } from "../lib/motion.js";

/* The poppable soap bubbles behind the home hero. Attaches to the hero section that contains it. */
export default function HeroBubbles() {
  const canvas = useRef(null);
  useEffect(() => {
    const cvs = canvas.current;
    return initBubbles(cvs.parentElement, cvs, !motionOK());
  }, []);
  return <canvas ref={canvas} className="hero-canvas" aria-hidden="true" />;
}
