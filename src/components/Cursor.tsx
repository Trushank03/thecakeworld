import { useEffect, useRef } from "react";

/** Soft candle-light that follows the pointer (desktop only) + a small ring that blooms over links. */
export function Cursor() {
  const glow = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let tx = window.innerWidth / 2,
      ty = window.innerHeight / 2,
      gx = tx,
      gy = ty,
      rx = tx,
      ry = ty,
      raf = 0,
      hover = false;

    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const t = e.target as HTMLElement | null;
      hover = !!t?.closest("a,button,[data-hover],input,select,textarea,label");
    };
    const loop = () => {
      gx += (tx - gx) * 0.08;
      gy += (ty - gy) * 0.08;
      rx += (tx - rx) * 0.22;
      ry += (ty - ry) * 0.22;
      if (glow.current) glow.current.style.transform = `translate3d(${gx - 300}px, ${gy - 300}px, 0)`;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0) scale(${hover ? 1.9 : 1})`;
        ring.current.style.opacity = hover ? "0.9" : "0.55";
        ring.current.style.background = hover ? "rgba(240,189,58,0.12)" : "transparent";
      }
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[80] hidden [@media(pointer:fine)]:block" aria-hidden>
      <div
        ref={glow}
        className="absolute left-0 top-0 h-[600px] w-[600px] rounded-full mix-blend-screen"
        style={{ background: "radial-gradient(circle, rgba(240,189,58,0.13) 0%, rgba(233,138,164,0.05) 40%, transparent 68%)" }}
      />
      <div
        ref={ring}
        className="absolute left-0 top-0 h-9 w-9 rounded-full border border-gold/70 transition-[opacity,background] duration-300"
      />
    </div>
  );
}
