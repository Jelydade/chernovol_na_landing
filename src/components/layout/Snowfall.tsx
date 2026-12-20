"use client";

import { useEffect, useRef } from "react";
import s from "./NewYear.module.css";

const crystalArms = [
  "M0 0V-22 M-4-18L0-14L4-18 M-6-14L0-8L6-14 M-4-2L0-7L4-2",
  "M0 0V-21 M0-21L-3-16L0-12L3-16Z M-6-13L0-7L6-13 M-3-5H3",
  "M0 0V-22 M-5-17L0-12L5-17 M-6-10L0-6L6-10 M-6-13V-10H-9 M6-13V-10H9",
];

export function Snowfall() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = layer.current;
    if (!root) return;
    const mobile = matchMedia("(max-width: 740px), (pointer: coarse)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const flakes = Array.from(root.querySelectorAll("span"), element => ({
      element,
      duration: parseFloat(element.style.getPropertyValue("--fall-time")),
      offset: -parseFloat(element.style.getPropertyValue("--fall-delay")),
    }));
    let frame = 0;

    // Move the visible flakes directly, independently of CSS animation playback.
    const start = performance.now();
    const update = () => {
      cancelAnimationFrame(frame);
      for (const { element } of flakes) element.style.removeProperty("transform");
      root.removeAttribute("data-driven");
      if (!mobile.matches || document.hidden) return;
      const slow = reduced.matches;
      const visible = flakes.filter(({ element }) => element.offsetWidth > 0);
      const height = root.clientHeight + 60;

      function draw(now: number) {
        const elapsed = (now - start) / (slow ? 2000 : 1000);
        for (const { element, duration, offset } of visible) {
          const phase = ((elapsed + offset) / duration) % 1;
          const x = slow ? 0 : -12 + 56 * Math.min(phase, 1 - phase);
          element.style.transform = `translate(${x}px,${phase * height - 30}px) rotate(${slow ? 0 : phase * 190}deg)`;
        }
        frame = requestAnimationFrame(draw);
      }
      root.setAttribute("data-driven", "true");
      draw(performance.now());
    };

    update();
    window.addEventListener("resize", update);
    document.addEventListener("visibilitychange", update);
    reduced.addEventListener("change", update);
    mobile.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", update);
      document.removeEventListener("visibilitychange", update);
      reduced.removeEventListener("change", update);
      mobile.removeEventListener("change", update);
    };
  }, []);

  return (
    <div ref={layer} className={s.snow}>
      {Array.from({ length: 42 }, (_, i) => {
        // Stable positions and phases for server rendering and hydration.
        const duration = 14 + (i * 7) % 13;
        const size = 15 + (i * 5) % 11;
        return (
          <span
            key={i}
            style={{
              left: `${(i * 61.803 + 3) % 100}%`,
              ["--fall-time" as string]: `${duration}s`,
              opacity: 0.65 + (i % 5) * 0.08,
              ["--fall-delay" as string]: `-${duration * ((i * i * 13 + i * 7 + 9) % 101) / 101}s`,
            }}
          >
            <svg viewBox="-24 -24 48 48" width={size} height={size}
              fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              {Array.from({ length: 6 }, (_, ray) => (
                <path key={ray} d={crystalArms[i % crystalArms.length]} transform={`rotate(${ray * 60})`} />
              ))}
              <circle r="2" fill="white" />
            </svg>
          </span>
        );
      })}
    </div>
  );
}
