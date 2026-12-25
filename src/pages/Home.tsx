import { useRef } from "react";
import { Link } from "../router";
import { MENU, SHOP, img } from "../data";
import { CountUp, Lines, Parallax, Reveal, WipeImage } from "../components/Reveal";
import { Sparkles } from "../components/Sparkles";
import { Eyebrow, GoldButton, Marquee, SectionHead, Stars } from "../components/ui";
import { ReviewSlider } from "../components/ReviewSlider";

const FLAVOURS = ["Black Velvet", "Rasmalai", "Belgian Truffle", "White Forest", "Kaju Katli", "Royal Opera", "Kulfi Falooda", "Butterscotch", "Red Velvet", "Mango Filling", "Choco Walnut", "Gulab Jamun"];

const SIGNATURE = [
  { name: "Truffle Overload", tag: "Chocolate", image: img.drip, cat: 0, idx: 12 },
  { name: "Red Velvet Cake", tag: "Cream cheese", image: img.redvelvet, cat: 1, idx: 6 },
  { name: "White Forest Cake", tag: "Fresh cream", image: img.fresh, cat: 2, idx: 5 },
  { name: "Rasmalai", tag: "Indian sweet", image: img.indian, cat: 1, idx: 0 },
  { name: "Butterscotch Cake", tag: "Fresh cream", image: img.pastry, cat: 2, idx: 4 },
];

function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden">
      <img src={img.hero} alt="Chocolate truffle cake in a warmly lit patisserie" className="kenburns absolute inset-0 h-full w-full object-cover [object-position:68%_center]" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/40 to-transparent" />
      <div className="breathe absolute -left-32 bottom-0 h-[600px] w-[600px] rounded-full bg-gold/15 blur-[130px]" />
      <div className="breathe absolute right-0 top-10 h-[420px] w-[420px] rounded-full bg-berry/15 blur-[130px]" style={{ animationDelay: "-3s" }} />
      <Sparkles count={60} />

      <div className="relative mx-auto w-full max-w-[1500px] px-6 pb-16 pt-40 md:px-10 md:pb-24">
        <div className="fade-up" style={{ animationDelay: "0.1s" }}>
          <Eyebrow>Nilaje · Kalyan · Maharashtra</Eyebrow>
        </div>
        <p className="fade-up mt-8 font-deva text-xl text-gold-soft/80 md:text-2xl" style={{ animationDelay: "0.35s" }}>
          {SHOP.nameDeva} <span className="text-cream/40">(निळजे)</span>
        </p>
        <Lines
          immediate
          delay={450}
          step={180}
          className="font-display text-[clamp(72px,15vw,236px)] font-light leading-[0.84] tracking-tight text-cream"
          lines={["The Cake", <span key="w" className="gold-text pr-6 italic">World</span>]}
        />
        <div className="mt-8 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="fade-up font-script text-3xl text-rose md:text-4xl" style={{ animationDelay: "1.2s" }}>
              every slice, a celebration
            </p>
            <p className="fade-up mt-5 text-base leading-relaxed text-cream/70 md:text-lg" style={{ animationDelay: "1.4s" }}>
              Fresh cream cakes, silky chocolate truffles and Indian-sweet flavours — baked daily and designed exactly the way you imagine your day.
            </p>
            <div className="fade-up mt-9 flex flex-wrap gap-4" style={{ animationDelay: "1.6s" }}>
              <Link to="/menu"><GoldButton>Explore the menu</GoldButton></Link>
              <Link to="/custom" className="rounded-full border border-cream/30 px-8 py-4 text-[12px] uppercase tracking-[0.24em] text-cream transition-colors hover:border-gold hover:text-gold">
                Design your cake
              </Link>
            </div>
          </div>

          <div className="fade-up flex items-center gap-8 md:gap-12" style={{ animationDelay: "1.9s" }}>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-6xl text-gold">{SHOP.rating}</span>
                <Stars className="text-sm" />
              </div>
              <p className="mt-1 text-[11px] uppercase tracking-[0.25em] text-cream/55">{SHOP.reviewCount} Google reviews</p>
            </div>
            <div className="hidden h-14 w-px bg-cream/15 sm:block" />
            <div className="hidden sm:block">
              <p className="flex items-center gap-2 text-sm text-cream">
                <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
                Open
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.25em] text-cream/55">Closes {SHOP.closes}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
        <span className="text-[10px] uppercase tracking-[0.4em] text-cream/50">Scroll</span>
        <span className="scroll-cue h-12 w-px bg-gold" />
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="relative overflow-hidden bg-ink py-28 md:py-44">
      <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.05] blur-[140px]" />
      <div className="relative mx-auto grid max-w-[1500px] items-center gap-16 px-6 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal v="fade"><Eyebrow>The Cake World</Eyebrow></Reveal>
          <Lines
            className="mt-8 font-display text-[clamp(38px,5.4vw,82px)] font-light leading-[1.02]"
            lines={["A little shop in Nilaje", <>with a <em className="gold-text pr-2">very big</em> love</>, "for cake."]}
          />
          <Reveal delay={200}>
            <p className="mt-10 max-w-lg text-lg leading-relaxed text-cream/65">
              People call us for kitty parties, first birthdays, anniversaries and “just because” Tuesdays. Our guests say the cakes are fresh, moist and beautifully designed — and that they turn up on time. That’s the whole recipe.
            </p>
          </Reveal>
          <Reveal delay={350}>
            <Link to="/story" className="link-u mt-10 inline-block pb-1 text-[12px] uppercase tracking-[0.28em] text-gold">
              Read our story →
            </Link>
          </Reveal>
        </div>

        <div className="relative lg:col-span-6">
          <WipeImage src={img.redvelvet} alt="Red velvet cake slice" className="aspect-[4/5] w-[78%] rounded-t-[999px]" />
          <div className="absolute -bottom-16 right-0 w-[48%]">
            <div className="floaty">
              <WipeImage src={img.baker} alt="Piping cream rosettes" delay={300} className="aspect-square rounded-full border-[6px] border-ink shadow-2xl" />
            </div>
          </div>
          <div className="absolute -left-6 top-10 hidden rotate-[-8deg] rounded-full border border-gold/40 bg-ink/80 px-6 py-3 font-script text-2xl text-gold backdrop-blur md:block">
            baked fresh daily
          </div>
        </div>
      </div>
    </section>
  );
}

function Signature() {
  const rail = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => rail.current?.scrollBy({ left: d * 420, behavior: "smooth" });
  return (
    <section className="relative bg-coal py-28 md:py-40">
      <div className="mx-auto flex max-w-[1500px] items-end justify-between px-6 md:px-10">
        <SectionHead eyebrow="Signature cakes" script="our most-loved" title={["From the", <em key="c" className="gold-text pr-3">display case</em>]} />
        <div className="hidden gap-3 md:flex">
          {[-1, 1].map((d) => (
            <button key={d} onClick={() => scroll(d)} aria-label={d < 0 ? "Previous" : "Next"} className="flex h-14 w-14 items-center justify-center rounded-full border border-cream/25 text-xl transition-all hover:border-gold hover:bg-gold hover:text-ink">
              {d < 0 ? "←" : "→"}
            </button>
          ))}
        </div>
      </div>

      <div ref={rail} className="snap-x-hide mt-16 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 md:gap-8 md:px-10">
        {SIGNATURE.map((s, i) => {
          const cake = MENU[s.cat].cakes[s.idx === 12 ? 12 : s.idx];
          return (
            <Reveal key={s.name} delay={i * 90} className="group w-[78vw] shrink-0 snap-start sm:w-[380px]">
              <Link to="/menu" onClick={() => sessionStorage.setItem("menuTab", MENU[s.cat].id)} data-hover>
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-2xl">
                  <img src={s.image} alt={s.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent opacity-80" />
                  <span className="absolute left-1/2 top-6 -translate-x-1/2 rounded-full border border-cream/30 bg-ink/40 px-4 py-1 text-[10px] uppercase tracking-[0.3em] backdrop-blur">{s.tag}</span>
                  <div className="absolute inset-x-0 bottom-0 p-6 text-center">
                    <p className="text-[11px] uppercase tracking-[0.3em] text-gold-soft">½ Kg from ₹{cake.half}</p>
                  </div>
                </div>
                <div className="mt-6 flex items-baseline justify-between gap-4 border-b border-cream/15 pb-5 transition-colors group-hover:border-gold">
                  <h3 className="font-display text-3xl font-light">{s.name}</h3>
                  <span className="text-gold transition-transform duration-500 group-hover:translate-x-2">→</span>
                </div>
              </Link>
            </Reveal>
          );
        })}
        <div className="w-4 shrink-0" />
      </div>
    </section>
  );
}

function ThreeMenus() {
  return (
    <section className="relative overflow-hidden bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <SectionHead eyebrow="The Menu Card" script="three ways to say yum" title={["Chocolate, mithai", <>&amp; <em key="f" className="gold-text pr-3">fresh cream</em></>]} />
        <div className="mt-16 flex flex-col gap-4 md:h-[640px] md:flex-row">
          {MENU.map((c, i) => (
            <div key={c.id} className="group relative h-[420px] overflow-hidden rounded-3xl md:h-auto md:flex-1 md:transition-[flex] md:duration-[1100ms] md:ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:flex-[2.2]">
              <Reveal delay={i * 120} className="absolute inset-0">
              <Link to="/menu" onClick={() => sessionStorage.setItem("menuTab", c.id)} className="absolute inset-0" data-hover>
                <img src={c.image} alt={c.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/30 to-ink/20 transition-colors duration-700 group-hover:from-ink/80" />
                <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
                  <p className="font-script text-3xl text-rose">{c.script}</p>
                  <h3 className="mt-2 font-display text-4xl font-light leading-none md:text-5xl">{c.title}</h3>
                  <div className="grid grid-rows-[0fr] transition-all duration-700 group-hover:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">{c.blurb}</p>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-cream/20 pt-5 text-[11px] uppercase tracking-[0.28em]">
                    <span className="text-gold-soft">{c.cakes.length} flavours</span>
                    <span className="text-cream transition-transform duration-500 group-hover:translate-x-2">View prices →</span>
                  </div>
                </div>
              </Link>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section className="relative overflow-hidden bg-cream text-ink">
      <div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-rose/30 blur-[120px]" />
      <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-gold/30 blur-[120px]" />
      <div className="relative mx-auto grid max-w-[1500px] items-center gap-16 px-6 py-28 md:px-10 md:py-40 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1">
          <Parallax src={img.custom} speed={0.08} className="aspect-[4/5] rounded-[2rem] shadow-[0_50px_100px_-30px_rgba(120,20,50,0.5)]" pos="35% center" />
          <div className="absolute -right-4 bottom-10 hidden rotate-6 rounded-2xl bg-ink px-6 py-5 text-cream shadow-2xl md:block">
            <p className="font-script text-3xl text-gold">Custom made</p>
            <p className="text-xs uppercase tracking-[0.25em] text-cream/60">your theme · your name</p>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <SectionHead dark={false} eyebrow="Custom Cake Studio" script="your idea, our oven" title={["Tell us the dream.", <em key="w" className="pr-3 text-berry">We’ll bake it.</em>]} />
          <Reveal delay={200}>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-ink/70">
              Cartoon-themed first birthdays, glossy red tiers, kitty-party showstoppers — guests keep coming back because we turn a photo or a sentence into a real, delicious cake.
            </p>
          </Reveal>
          <ol className="mt-12 space-y-0 border-t border-ink/15">
            {[
              ["01", "Share the idea", "Occasion, theme, colours, message."],
              ["02", "Pick flavour & weight", "Anything from our menu card."],
              ["03", "We bake & decorate", "Fresh on the day it’s needed."],
              ["04", "Delivered on time", "Guests praise our punctuality."],
            ].map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 100} as="li" className="group flex items-baseline gap-6 border-b border-ink/15 py-5 transition-colors hover:bg-ink/[0.03]">
                <span className="font-display text-2xl italic text-berry">{n}</span>
                <span className="flex-1">
                  <span className="block font-display text-2xl">{t}</span>
                  <span className="text-sm text-ink/55">{d}</span>
                </span>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={300}>
            <Link to="/custom" className="mt-12 inline-block"><span className="btn-gold inline-block rounded-full bg-ink px-9 py-4 text-[12px] uppercase tracking-[0.24em] text-cream transition-colors hover:text-ink"><span className="relative z-10">Open the studio</span></span></Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Numbers() {
  const stats = [
    { n: SHOP.rating, d: 1, s: "", l: "Google rating" },
    { n: SHOP.reviewCount, d: 0, s: "", l: "Happy reviews" },
    { n: 50, d: 0, p: "₹", s: "", l: "Pastries from" },
    { n: 11, d: 0, s: " PM", l: "Open till" },
  ];
  return (
    <section className="relative overflow-hidden border-y border-gold/15 bg-coal py-20">
      <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-y-12 px-6 md:grid-cols-4 md:px-10">
        {stats.map((s, i) => (
          <Reveal key={s.l} delay={i * 100} className="text-center md:border-r md:border-cream/10 md:last:border-0">
            <div className="gold-text font-display text-[clamp(56px,7vw,110px)] font-light leading-none">
              <CountUp to={s.n} decimals={s.d} prefix={s.p} suffix={s.s} />
            </div>
            <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-cream/55">{s.l}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Voices() {
  return (
    <section className="relative overflow-hidden bg-ink py-28 md:py-40">
      <img src={img.display} alt="" className="absolute inset-0 h-full w-full object-cover opacity-[0.12]" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />
      <div className="relative mx-auto grid max-w-[1300px] gap-16 px-6 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHead eyebrow="Kind words" script="from our regulars" title={["Loved,", <em key="a" className="gold-text pr-3">cake by cake</em>]} />
          <Reveal delay={200}>
            <Link to="/reviews" className="link-u mt-10 inline-block pb-1 text-[12px] uppercase tracking-[0.28em] text-gold">All reviews →</Link>
          </Reveal>
        </div>
        <div className="lg:col-span-8"><Reveal><ReviewSlider /></Reveal></div>
      </div>
    </section>
  );
}

function VisitBand() {
  return (
    <section className="relative flex min-h-[88svh] items-center overflow-hidden">
      <Parallax src={img.interior} speed={0.12} className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink" />
      <Sparkles count={30} />
      <div className="relative mx-auto w-full max-w-[1500px] px-6 py-28 md:px-10">
        <SectionHead eyebrow="Come say hello" script="the oven is warm" title={["Visit us in", <em key="n" className="gold-text pr-3">Nilaje</em>]} />
        <Reveal delay={200}>
          <address className="mt-10 max-w-md text-lg not-italic leading-relaxed text-cream/75">
            {SHOP.address}
            <span className="mt-2 block text-sm text-cream/45">{SHOP.landmark}</span>
          </address>
        </Reveal>
        <Reveal delay={300} className="mt-10 flex flex-wrap items-center gap-5">
          <Link to="/visit"><GoldButton>Visit &amp; order</GoldButton></Link>
          <a href={`tel:${SHOP.phoneTel}`} className="font-display text-3xl text-cream transition-colors hover:text-gold">{SHOP.phoneDisplay}</a>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <div className="border-y border-gold/15 bg-coal py-8 text-cream/80">
        <Marquee items={FLAVOURS} />
      </div>
      <Intro />
      <Signature />
      <ThreeMenus />
      <Studio />
      <Numbers />
      <Voices />
      <VisitBand />
    </>
  );
}
