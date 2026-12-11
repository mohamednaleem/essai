"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef } from "react";

export default function ScrollControls() {
  const barRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const scrollable = root.scrollHeight - root.clientHeight;
      const progress = scrollable > 0
        ? Math.min(1, Math.max(0, window.scrollY / scrollable))
        : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(100 * (1 - progress));
      if (buttonRef.current) buttonRef.current.hidden = window.scrollY < 300;
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    const mutations = new MutationObserver(schedule);
    observer.observe(document.documentElement);
    observer.observe(document.body);
    mutations.observe(document.body, { childList: true, characterData: true, subtree: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("load", schedule, true);
    update();
    return () => {
      observer.disconnect();
      mutations.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("load", schedule, true);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <div ref={barRef} className="scroll-progress-fill" />
      </div>
      <button
        ref={buttonRef}
        className="scroll-top"
        type="button"
        aria-label="Scroll to top"
        hidden
        onClick={() => window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        })}
      >
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <circle className="scroll-top-track" cx="24" cy="24" r="21" />
          <circle ref={ringRef} className="scroll-top-ring" cx="24" cy="24" r="21" pathLength="100" />
        </svg>
        <ArrowUp size={19} aria-hidden="true" />
      </button>
    </>
  );
}
