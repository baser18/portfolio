"use client";

import { useEffect, useRef } from "react";

/**
 * Full-viewport fixed layer with a grid pattern and gradient orbs
 * that smoothly follow the cursor at different parallax depths.
 * Falls back to static when prefers-reduced-motion is active.
 */
export default function ReactiveBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mql.matches) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId: number;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX / window.innerWidth - 0.5;
      targetY = e.clientY / window.innerHeight - 0.5;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      el.style.setProperty("--mx", currentX.toFixed(5));
      el.style.setProperty("--my", currentY.toFixed(5));
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ "--mx": "0", "--my": "0" } as React.CSSProperties}
    >
      {/* Grid pattern layer */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(139,92,246,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Orb 1 — large violet, slow depth */}
      <div
        className="absolute rounded-full"
        style={{
          top: "-5%",
          right: "-10%",
          width: "700px",
          height: "700px",
          background:
            "radial-gradient(circle, rgba(139,92,246,0.4) 0%, rgba(139,92,246,0.15) 40%, transparent 70%)",
          filter: "blur(60px)",
          transform:
            "translate(calc(var(--mx) * -180px), calc(var(--my) * -140px))",
          willChange: "transform",
        }}
      />

      {/* Orb 2 — medium blue, medium depth */}
      <div
        className="absolute rounded-full"
        style={{
          bottom: "-10%",
          left: "-10%",
          width: "550px",
          height: "550px",
          background:
            "radial-gradient(circle, rgba(59,130,246,0.35) 0%, rgba(59,130,246,0.12) 40%, transparent 70%)",
          filter: "blur(50px)",
          transform:
            "translate(calc(var(--mx) * -110px), calc(var(--my) * -90px))",
          willChange: "transform",
        }}
      />

      {/* Orb 3 — cyan, fast depth */}
      <div
        className="absolute rounded-full"
        style={{
          top: "35%",
          left: "40%",
          width: "400px",
          height: "400px",
          background:
            "radial-gradient(circle, rgba(6,182,212,0.25) 0%, rgba(6,182,212,0.08) 40%, transparent 70%)",
          filter: "blur(45px)",
          transform:
            "translate(calc(var(--mx) * -250px), calc(var(--my) * -200px))",
          willChange: "transform",
        }}
      />

      {/* Orb 4 — rose accent, fastest depth */}
      <div
        className="absolute rounded-full"
        style={{
          top: "55%",
          right: "15%",
          width: "280px",
          height: "280px",
          background:
            "radial-gradient(circle, rgba(244,114,182,0.2) 0%, rgba(244,114,182,0.06) 40%, transparent 70%)",
          filter: "blur(40px)",
          transform:
            "translate(calc(var(--mx) * -320px), calc(var(--my) * -280px))",
          willChange: "transform",
        }}
      />

      {/* Orb 5 — emerald, counter-movement */}
      <div
        className="absolute rounded-full"
        style={{
          top: "10%",
          left: "15%",
          width: "420px",
          height: "420px",
          background:
            "radial-gradient(circle, rgba(52,211,153,0.15) 0%, rgba(52,211,153,0.05) 40%, transparent 70%)",
          filter: "blur(50px)",
          transform:
            "translate(calc(var(--mx) * 140px), calc(var(--my) * 120px))",
          willChange: "transform",
        }}
      />
    </div>
  );
}
