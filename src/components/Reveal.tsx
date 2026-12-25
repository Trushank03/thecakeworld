import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

export function useInView<T extends Element>(threshold = 0.15, once = true) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          if (once) io.disconnect();
        } else if (!once) setSeen(false);
      },
      { threshold, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, once]);
  return [ref, seen] as const;
}

type RevealProps = {
  children: ReactNode;
  delay?: number;
  v?: "up" | "left" | "right" | "scale" | "fade";
  className?: string;
  as?: ElementType;
  style?: CSSProperties;
};

export function Reveal({ children, delay = 0, v = "up", className = "", as: Tag = "div", style }: RevealProps) {
  const [ref, seen] = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      data-v={v}
      className={`rv ${seen ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  );
}

/** Headline revealed line by line from behind a mask. */
export function Lines({
  lines,
  className = "",
  delay = 0,
  step = 120,
  immediate = false,
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
  step?: number;
  immediate?: boolean;
}) {
  const [ref, seen] = useInView<HTMLDivElement>(0.2);
  const on = immediate || seen;
  return (
    <div ref={ref} className={`${on ? "in" : ""} ${className}`}>
      {lines.map((l, i) => (
        <span className="mask-line" key={i}>
          <span style={{ transitionDelay: `${delay + i * step}ms` }}>{l}</span>
        </span>
      ))}
    </div>
  );
}

/** Image that wipes open and settles from a slow zoom. */
export function WipeImage({
  src,
  alt = "",
  className = "",
  imgClass = "",
  delay = 0,
  pos = "center",
}: {
  src: string;
  alt?: string;
  className?: string;
  imgClass?: string;
  delay?: number;
  pos?: string;
}) {
  const [ref, seen] = useInView<HTMLDivElement>(0.1);
  return (
    <div
      ref={ref}
      className={`img-wipe overflow-hidden ${seen ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <img src={src} alt={alt} loading="lazy" className={`h-full w-full object-cover ${imgClass}`} style={{ objectPosition: pos, transitionDelay: `${delay}ms` }} />
    </div>
  );
}

/** Parallax image: moves slower than the page. */
export function Parallax({
  src,
  alt = "",
  speed = 0.15,
  className = "",
  pos = "center",
}: {
  src: string;
  alt?: string;
  speed?: number;
  className?: string;
  pos?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLImageElement>(null);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const w = wrap.current;
      const i = inner.current;
      if (!w || !i) return;
      const r = w.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -100 || r.top > vh + 100) return;
      const center = r.top + r.height / 2 - vh / 2;
      i.style.transform = `translate3d(0, ${-center * speed}px, 0) scale(${1 + Math.abs(speed) * 2.4})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [speed]);
  return (
    <div ref={wrap} className={`relative overflow-hidden ${className}`}>
      <img ref={inner} src={src} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover will-change-transform" style={{ objectPosition: pos }} />
    </div>
  );
}

export function CountUp({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1800,
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.4);
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setV(to * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, duration]);
  return (
    <span ref={ref}>
      {prefix}
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
}
