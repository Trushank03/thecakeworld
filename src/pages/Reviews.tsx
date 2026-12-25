import { REVIEWS, SHOP, TAGS, img } from "../data";
import { CountUp, Reveal } from "../components/Reveal";
import { GoldButton, PageHero, SectionHead, Stars } from "../components/ui";

export default function Reviews() {
  return (
    <>
      <PageHero eyebrow="Reviews" script="straight from our guests" title={["Rated", "4.7 stars"]} sub={`${SHOP.reviewCount} people on Google have shared what they think of The Cake World.`} image={img.redvelvet} pos="center 40%" />

      <section className="chalk relative overflow-x-clip py-28 md:py-36">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-6 md:px-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <div className="rounded-[2rem] border border-gold/20 bg-gradient-to-br from-[#1b130e] to-[#0e0907] p-10">
                <div className="flex items-end gap-6">
                  <span className="gold-text font-display text-[130px] font-light leading-[0.8]"><CountUp to={SHOP.rating} decimals={1} /></span>
                  <div className="pb-2">
                    <Stars className="text-2xl" />
                    <p className="mt-2 text-xs uppercase tracking-[0.25em] text-cream/55">{SHOP.reviewCount} reviews</p>
                  </div>
                </div>
                <div className="my-8 h-px bg-gradient-to-r from-gold/40 to-transparent" />
                <p className="text-[11px] uppercase tracking-[0.3em] text-rose">Review summary</p>
                <p className="mt-4 font-display text-2xl font-light italic leading-snug text-cream/90">
                  “People say this cake shop offers delicious, fresh, and beautifully designed cakes, with many customised options available. They also highlight excellent service, including on-time delivery and helpful staff. Guests mention reasonable prices and good value for money.”
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {TAGS.map((t) => (
                    <span key={t.t} className="rounded-full border border-gold/30 px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] text-gold-soft">
                      {t.t} · {t.n}
                    </span>
                  ))}
                </div>
                <a href={SHOP.mapsLink} target="_blank" rel="noreferrer" className="mt-10 inline-block"><GoldButton>Write a review ↗</GoldButton></a>
              </div>
            </div>
          </Reveal>

          <div className="space-y-8 lg:col-span-7">
            {REVIEWS.map((r, i) => (
              <Reveal key={r.name} delay={i * 100}>
                <article className="group relative overflow-hidden rounded-[1.75rem] border border-cream/10 bg-white/[0.025] p-8 transition-all duration-700 hover:-translate-y-1 hover:border-gold/40 md:p-10">
                  <span className="pointer-events-none absolute -right-2 -top-10 font-display text-[180px] leading-none text-gold/10 transition-colors group-hover:text-gold/20">”</span>
                  <header className="flex items-center gap-4">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-gold to-[#b98a1f] font-display text-2xl text-ink">{r.name[0].toUpperCase()}</span>
                    <div>
                      <h3 className="text-base uppercase tracking-[0.18em]">{r.name}</h3>
                      <p className="text-xs text-cream/45">{r.meta} · {r.when}</p>
                    </div>
                  </header>
                  <Stars className="mt-6 block text-sm" />
                  <p className="mt-4 font-display text-[22px] font-light leading-relaxed text-cream/85 md:text-2xl">{r.text}</p>
                </article>
              </Reveal>
            ))}
            <Reveal>
              <a href={SHOP.mapsLink} target="_blank" rel="noreferrer" className="group flex items-center justify-between rounded-[1.75rem] border border-dashed border-gold/40 p-8 transition-colors hover:bg-gold/[0.05]">
                <div>
                  <p className="font-display text-3xl italic">+152 more reviews</p>
                  <p className="text-sm text-cream/50">Read every one on Google Maps</p>
                </div>
                <span className="text-2xl text-gold transition-transform duration-500 group-hover:translate-x-2">↗</span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ink py-28 text-center">
        <SectionHead align="center" eyebrow="Your turn" script="had a slice?" title={["Tell us how", <em key="s" className="gold-text pr-3">it tasted</em>]} />
        <Reveal delay={300} className="mt-12">
          <a href={SHOP.mapsLink} target="_blank" rel="noreferrer"><GoldButton>Leave a review on Google ↗</GoldButton></a>
        </Reveal>
      </section>
    </>
  );
}
