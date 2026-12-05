"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface AnimatedCounterProps {
  value?: number;
  suffix?: string;
  text?: string;
  duration?: number;
}

/**
 * Renders the real final value in the server HTML (what search engines and
 * no-JS visitors see). The count-up only plays in the browser, once visible.
 */
export default function AnimatedCounter({ value = 0, suffix = "", text, duration = 1.6 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const reduce = useReducedMotion();
  const [count, setCount] = useState(value);
  const played = useRef(false);

  useEffect(() => {
    if (!isInView || reduce || text || played.current) return;
    played.current = true;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / (duration * 1000), 1);
      setCount(Math.max(1, Math.round((1 - Math.pow(1 - p, 3)) * value)));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, reduce, text, value, duration]);

  return (
    <span
      ref={ref}
      className="text-5xl md:text-6xl lg:text-7xl font-light text-gradient-gold"
      style={{ fontFamily: "var(--font-display)" }}
    >
      {text ? text : `${count}${suffix}`}
    </span>
  );
}
