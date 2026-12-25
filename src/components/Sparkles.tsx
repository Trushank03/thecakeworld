import { useEffect, useRef } from "react";

/** Drifting golden bokeh + twinkles. Cheap canvas, pauses when off-screen. */
export function Sparkles({ count = 55, className = "" }: { count?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0,
      h = 0,
      raf = 0,
      visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    type P = { x: number; y: number; r: number; vy: number; vx: number; a: number; t: number; s: number; tw: number; hue: number };
    const mk = (init: boolean): P => ({
      x: Math.random() * w,
      y: init ? Math.random() * h : h + 20,
      r: Math.random() < 0.18 ? 6 + Math.random() * 14 : 0.8 + Math.random() * 2.2,
      vy: 0.12 + Math.random() * 0.4,
      vx: (Math.random() - 0.5) * 0.18,
      a: 0.15 + Math.random() * 0.6,
      t: Math.random() * 6.28,
      s: 0.5 + Math.random() * 1.5,
      tw: Math.random() < 0.5 ? 1 : 0,
      hue: Math.random() < 0.8 ? 43 : Math.random() < 0.5 ? 345 : 30,
    });
    const ps: P[] = Array.from({ length: count }, () => mk(true));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.t += 0.015 * p.s;
        p.y -= p.vy;
        p.x += p.vx + Math.sin(p.t) * 0.12;
        if (p.y < -30) Object.assign(p, mk(false));
        const tw = p.tw ? 0.55 + 0.45 * Math.sin(p.t * 3) : 1;
        const alpha = p.a * tw * Math.min(1, (h - p.y) / 120) * Math.min(1, (p.y + 30) / 160);
        if (p.r > 5) {
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
          g.addColorStop(0, `hsla(${p.hue},90%,65%,${alpha * 0.35})`);
          g.addColorStop(1, `hsla(${p.hue},90%,60%,0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, 6.283);
          ctx.fill();
        } else {
          ctx.fillStyle = `hsla(${p.hue},95%,72%,${alpha})`;
          ctx.shadowColor = `hsla(${p.hue},95%,60%,${alpha})`;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, 6.283);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }
    };
    const loop = () => {
      if (visible) draw();
      raf = requestAnimationFrame(loop);
    };
    if (reduce) draw();
    else loop();

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [count]);

  return <canvas ref={ref} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
