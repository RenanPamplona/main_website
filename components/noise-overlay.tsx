"use client";

import { useEffect, useRef } from "react";

type Props = {
  intensity?: number;
  fps?: number;
};

// Grão animado por cima de tudo — idêntico ao da roleta.
export function NoiseOverlay({ intensity = 0.2, fps = 60 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let lastTime = 0;
    const frameInterval = 1000 / fps;
    const alpha = (intensity * 255) | 0;

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function fillGrain() {
      if (!canvas || !ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      const img = ctx.createImageData(w, h);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const v = (Math.random() * 255) | 0;
        d[i] = d[i + 1] = d[i + 2] = v;
        d[i + 3] = alpha;
      }
      ctx.putImageData(img, 0, 0);
    }

    function tick(ts: number) {
      if (ts - lastTime >= frameInterval) {
        fillGrain();
        lastTime = ts;
      }
      rafId = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [intensity, fps]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 h-full w-full"
      style={{ zIndex: 999, mixBlendMode: "overlay" }}
    />
  );
}
