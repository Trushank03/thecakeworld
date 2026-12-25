import type { ReactNode } from "react";
import { Lines, Reveal } from "./Reveal";
import { Sparkles } from "./Sparkles";

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-center gap-4 text-[11px] uppercase tracking-[0.38em] text-gold ${className}`}>
      <span className="h-px w-10 bg-gold/60" />
      {children}
    </div>
  );
}

/** Shared inner-page hero: image, glow, sparkles, big title. */
export function PageHero({
  eyebrow,
  script,
  title,
  sub,
  image,
  pos = "center",
}: {
  eyebrow: string;
  script: string;
  title: string[];
  sub?: string;
  image: string;
  pos?: string;
}) {
  return (
    <section className="relative flex min-h-[78svh] items-end overflow-hidden">
      <img src={image} alt="" className="kenburns absolute inset-0 h-full w-full object-cover" style={{ objectPosition: pos }} />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-transparent to-transparent" />
      <div className="breathe absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-gold/10 blur-[120px]" />
      <Sparkles count={34} />
      <div className="relative mx-auto w-full max-w-[1500px] px-6 pb-20 pt-40 md:px-10 md:pb-28">
        <Reveal v="fade"><Eyebrow>{eyebrow}</Eyebrow></Reveal>
        <Reveal delay={150}>
          <p className="mt-6 font-script text-4xl text-rose md:text-5xl">{script}</p>
        </Reveal>
        <Lines
          immediate
          delay={250}
          className="mt-2 font-display text-[clamp(56px,10vw,150px)] font-light leading-[0.92] text-cream"
          lines={title.map((t, i) => (i === title.length - 1 ? <em key={i} className="gold-text pr-4">{t}</em> : t))}
        />
        {sub && (
          <Reveal delay={700}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-cream/65 md:text-lg">{sub}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  script,
  align = "left",
  dark = true,
}: {
  eyebrow: string;
  title: ReactNode[];
  script?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  return (
    <div className={align === "center" ? "flex flex-col items-center text-center" : ""}>
      <Reveal v="fade">
        <Eyebrow className={dark ? "" : "!text-berry [&>span]:!bg-berry/50"}>{eyebrow}</Eyebrow>
      </Reveal>
      {script && (
        <Reveal delay={100}>
          <p className={`mt-5 font-script text-3xl md:text-4xl ${dark ? "text-rose" : "text-berry"}`}>{script}</p>
        </Reveal>
      )}
      <Lines
        className={`mt-2 font-display text-[clamp(40px,6vw,92px)] font-light leading-[0.98] ${dark ? "text-cream" : "text-ink"}`}
        lines={title}
      />
    </div>
  );
}

export function Marquee({ items, className = "", rev = false }: { items: string[]; className?: string; rev?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className={`marquee overflow-hidden ${className}`}>
      <div className={`marquee-track flex items-center ${rev ? "rev" : ""}`}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((t, i) => (
              <span key={i} className="flex items-center whitespace-nowrap">
                <span className="px-8 font-display text-[clamp(36px,5vw,72px)] font-light italic">{t}</span>
                <span className="text-gold">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function GoldButton({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`btn-gold inline-block rounded-full bg-gold px-8 py-4 text-[12px] font-medium uppercase tracking-[0.24em] text-ink ${className}`}><span className="relative z-10">{children}</span></span>;
}

export function Stars({ n = 5, className = "" }: { n?: number; className?: string }) {
  return <span className={`tracking-[0.2em] text-gold ${className}`}>{"★".repeat(n)}</span>;
}
