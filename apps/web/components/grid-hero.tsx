"use client";

import { useEffect, useRef } from "react";

export function GridHero() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!glowRef.current) return;
      glowRef.current.style.left = `${e.clientX}px`;
      glowRef.current.style.top = `${e.clientY}px`;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {/* Animated grid background */}
      <div className="absolute inset-0 grid-bg" aria-hidden="true" />
      {/* Cursor glow */}
      <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
      {/* Radial fade overlay so grid fades at edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, transparent 60%, #0a0a0a 100%)",
        }}
        aria-hidden="true"
      />
    </>
  );
}
