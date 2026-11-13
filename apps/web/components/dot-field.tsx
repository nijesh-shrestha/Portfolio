"use client";

import { useEffect, useRef } from "react";

const DOT_SPACING = 28;
const MAX_POINTER_DISTANCE = 120;

export function DotField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let pointer = { x: -1000, y: -1000 };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (time = 0) => {
      context.clearRect(0, 0, width, height);
      const isStatic = reducedMotion.matches || coarsePointer.matches;
      const drift = isStatic ? 0 : time * 0.00015;

      for (let y = DOT_SPACING / 2; y < height; y += DOT_SPACING) {
        for (let x = DOT_SPACING / 2; x < width; x += DOT_SPACING) {
          const wave = isStatic ? 0 : Math.sin(drift + (x + y) * 0.008) * 1.5;
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const proximity = isStatic
            ? 0
            : Math.max(0, 1 - distance / MAX_POINTER_DISTANCE);
          const radius = 1 + proximity * 1.1;

          context.beginPath();
          context.arc(x + wave + (dx / Math.max(distance, 1)) * proximity * 3, y + wave + (dy / Math.max(distance, 1)) * proximity * 3, radius, 0, Math.PI * 2);
          context.fillStyle = `rgba(255, 255, 255, ${0.08 + proximity * 0.15})`;
          context.fill();
        }
      }

      if (!isStatic) animationFrame = requestAnimationFrame(draw);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove);
    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="dot-field" aria-hidden="true" />;
}
