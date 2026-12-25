import { Link } from "../router";
import { SHOP, TAGS, img } from "../data";
import { CountUp, Lines, Parallax, Reveal, WipeImage } from "../components/Reveal";
import { Eyebrow, GoldButton, Marquee, PageHero, SectionHead } from "../components/ui";

const VALUES = [
  ["Fresh, always", "Guests keep telling us our cakes taste fresh and moist — because they’re baked for the day, not for the shelf."],
  ["Made your way", "Customised cakes are our pride. Bring a theme, a colour, a cartoon — we’ll build it layer by layer."],
  ["On time, every time", "Late cake is no cake. Reviewers regularly mention punctual delivery and friendly, helpful staff."],
  ["Honest pricing", "Pastries from ₹50, half-kilos from ₹350. Beautiful cake that’s kind on the pocket."],
];

export default function Story() {
  return (
    <>
      <PageHero eyebrow="Our Story" script="a little shop, a big heart" title={["Baked with", "love in Nilaje"]} sub="From Badalapur Pipeline Road to birthday tables across Kalyan — here’s what we believe in." image={img.baker} pos="center 40%" />

      {/* manifesto */}
      <section className="relative overflow-hidden bg-ink py-28 md:py-44">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <Reveal v="fade"><Eyebrow>Why we bake</Eyebrow></Reveal>
          <Lines
            className="mt-10 font-display text-[clamp(34px,5vw,76px)] font-light leading-[1.08]"
            lines={[
              "Cake isn’t just dessert.",
              <>It’s the <em key="a" className="gold-text pr-2">candle</em> you blow out,</>,
              "the photo everyone crowds around,",
              <>the <em key="b" className="text-rose">first bite</em> that makes the room go quiet.</>,
            ]}
          />
        </div>
      </section>

      {/* split */}
      <section className="bg-coal py-28 md:py-40">
        <div className="mx-auto grid max-w-[1500px] items-center gap-16 px-6 md:px-10 lg:grid-cols-2">
          <div className="relative">
            <Parallax src={img.display} speed={0.08} className="aspect-[5/6] rounded-[2rem]" pos="center" />
            <div className="absolute -bottom-8 -right-4 hidden w-56 md:block">
              <WipeImage src={img.pastry} className="aspect-square rounded-2xl border-4 border-coal shadow-2xl" />
            </div>
          </div>
          <div>
            <SectionHead eyebrow="The shop" script="where it all happens" title={["Fresh cakes,", <em key="s" className="gold-text pr-3">beautifully made</em>]} />
            <Reveal delay={200}>
              <div className="mt-10 space-y-6 text-lg leading-relaxed text-cream/65">
                <p>The Cake World — द केक वर्ल्ड — sits on Badalapur Pipeline Road in Nilaje, near Casa Bella Gold. Behind the glass counter you’ll find glossy glazed fruit cakes, cream-rosette classics, chocolate truffles and Indian-sweet creations.</p>
                <p>Our menu card runs from the humble ₹50 pastry to a one-kilo Cake World Cassotta, and every flavour can be customised for your occasion.</p>
              </div>
            </Reveal>
            <Reveal delay={300} className="mt-10 flex flex-wrap gap-3">
              {TAGS.map((t) => (
                <span key={t.t} className="rounded-full border border-gold/30 px-5 py-2 text-[12px] uppercase tracking-[0.18em] text-gold-soft">
                  {t.t} <span className="ml-1 text-cream/40">{t.n}</span>
                </span>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <div className="border-y border-gold/15 bg-ink py-8">
        <Marquee items={["Fresh", "Moist", "Customised", "On time", "Reasonable", "Beautifully designed"]} className="text-cream/80" />
      </div>

      {/* values */}
      <section className="relative overflow-hidden bg-cream py-28 text-ink md:py-40">
        <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-rose/30 blur-[120px]" />
        <div className="relative mx-auto max-w-[1500px] px-6 md:px-10">
          <SectionHead dark={false} eyebrow="What guests say we do best" script="the four promises" title={["Small shop,", <em key="p" className="pr-3 text-berry">big standards</em>]} />
          <div className="mt-20 grid border-t border-ink/15 md:grid-cols-2">
            {VALUES.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 2) * 120} className={`group border-b border-ink/15 py-12 md:px-10 ${i % 2 === 0 ? "md:border-r" : ""}`}>
                <span className="font-display text-xl italic text-berry">0{i + 1}</span>
                <h3 className="mt-3 font-display text-4xl font-light transition-transform duration-700 group-hover:translate-x-3">{t}</h3>
                <p className="mt-4 max-w-md text-ink/60">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* numbers */}
      <section className="relative overflow-hidden py-32">
        <Parallax src={img.interior} speed={0.1} className="absolute inset-0" />
        <div className="absolute inset-0 bg-ink/80" />
        <div className="relative mx-auto grid max-w-[1200px] gap-12 px-6 text-center md:grid-cols-3 md:px-10">
          {[
            [SHOP.rating, 1, "", "Average rating"],
            [SHOP.reviewCount, 0, "", "Google reviews"],
            [26, 0, "", "Flavours on the menu card"],
          ].map(([n, d, s, l], i) => (
            <Reveal key={String(l)} delay={i * 120}>
              <div className="gold-text font-display text-[clamp(64px,9vw,130px)] font-light leading-none">
                <CountUp to={n as number} decimals={d as number} suffix={s as string} />
              </div>
              <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-cream/60">{l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink py-28 text-center">
        <Reveal>
          <p className="font-script text-4xl text-rose">come taste the difference</p>
          <h2 className="mt-4 font-display text-[clamp(40px,6vw,90px)] font-light italic">Your table <span className="gold-text pr-3">awaits</span></h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/menu"><GoldButton>See the menu</GoldButton></Link>
            <Link to="/visit" className="rounded-full border border-cream/30 px-8 py-4 text-[12px] uppercase tracking-[0.24em] transition-colors hover:border-gold hover:text-gold">Find the shop</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
