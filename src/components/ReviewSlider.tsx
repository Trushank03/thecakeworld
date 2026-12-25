import { useEffect, useState } from "react";
import { REVIEWS } from "../data";
import { Stars } from "./ui";

export function ReviewSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % REVIEWS.length), 7000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="relative">
      <div className="pointer-events-none absolute -left-4 -top-16 select-none font-display text-[220px] leading-none text-gold/15 md:-left-10 md:text-[340px]">“</div>
      <div className="relative min-h-[360px] md:min-h-[300px]">
        {REVIEWS.map((r, k) => (
          <figure
            key={r.name}
            className="absolute inset-0 transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              opacity: k === i ? 1 : 0,
              transform: k === i ? "none" : k < i ? "translateY(-30px)" : "translateY(30px)",
              pointerEvents: k === i ? "auto" : "none",
              filter: k === i ? "none" : "blur(6px)",
            }}
          >
            <Stars className="text-lg" />
            <blockquote className="mt-5 font-display text-[clamp(26px,3.6vw,50px)] font-light italic leading-[1.18] text-cream">
              {r.short}
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-gold to-[#b98a1f] font-display text-xl text-ink">
                {r.name[0].toUpperCase()}
              </span>
              <span>
                <span className="block text-sm uppercase tracking-[0.2em] text-cream">{r.name}</span>
                <span className="block text-xs text-cream/45">{r.meta} · {r.when}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-3">
        {REVIEWS.map((_, k) => (
          <button key={k} aria-label={`Review ${k + 1}`} onClick={() => setI(k)} className="group py-3">
            <span className={`block h-px transition-all duration-700 ${k === i ? "w-16 bg-gold" : "w-8 bg-cream/25 group-hover:bg-cream/60"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
