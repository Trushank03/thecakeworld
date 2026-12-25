import { useEffect, useMemo, useState } from "react";
import { MENU, img, type Category } from "../data";
import { useCart, type Size } from "../cart";
import { Reveal } from "../components/Reveal";
import { Marquee, PageHero } from "../components/ui";

const SIZES: { k: "pastry" | "half" | "kg"; label: Size }[] = [
  { k: "pastry", label: "Pastry" },
  { k: "half", label: "½ Kg" },
  { k: "kg", label: "1 Kg" },
];

function PriceBtn({ name, size, price }: { name: string; size: Size; price: number }) {
  const { add } = useCart();
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={() => {
        add(name, size, price);
        setDone(true);
        window.setTimeout(() => setDone(false), 900);
      }}
      title={`Add ${name} (${size}) to your list`}
      className={`group/p relative h-12 w-[4.2rem] overflow-hidden rounded-full border text-sm transition-all duration-500 sm:w-24 sm:text-base ${
        done ? "border-gold bg-gold text-ink" : "border-cream/15 text-cream hover:border-gold hover:bg-gold/10"
      }`}
    >
      <span className={`absolute inset-0 flex items-center justify-center transition-transform duration-500 ${done ? "-translate-y-full" : "group-hover/p:-translate-y-full"}`}>₹{price}</span>
      <span className={`absolute inset-0 flex items-center justify-center text-xs uppercase tracking-widest transition-transform duration-500 ${done ? "translate-y-0" : "translate-y-full group-hover/p:translate-y-0"}`}>
        {done ? "✓" : "+ add"}
      </span>
    </button>
  );
}

function Board({ cat, query }: { cat: Category; query: string }) {
  const rows = useMemo(
    () => cat.cakes.filter((c) => (c.name + c.desc).toLowerCase().includes(query.toLowerCase())),
    [cat, query]
  );
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <aside className="lg:col-span-4">
        <div className="lg:sticky lg:top-32">
          <div className="fade-up relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-3xl">
            <img src={cat.image} alt={cat.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-center">
              <p className="font-script text-3xl text-gold">{cat.script}</p>
            </div>
          </div>
          <p className="fade-up mt-6 text-sm leading-relaxed text-cream/60" style={{ animationDelay: "0.15s" }}>{cat.blurb}</p>
          <p className="mt-4 text-xs leading-relaxed text-cream/35">Tap any price to add it to your list. Designer, photo and tiered cakes are quoted on WhatsApp.</p>
        </div>
      </aside>

      <div className="lg:col-span-8">
        <div className="hidden items-end justify-between border-b border-gold/30 pb-4 sm:flex">
          <span className="font-script text-3xl text-gold">Flavour</span>
          <div className="flex gap-3">
            {SIZES.map((s) => (
              <span key={s.k} className="w-24 text-center text-[11px] uppercase tracking-[0.25em] text-rose">{s.label}</span>
            ))}
          </div>
        </div>
        {rows.length === 0 && <p className="py-20 text-center font-display text-2xl italic text-cream/50">No flavours match “{query}”.</p>}
        {rows.map((c, i) => (
          <div
            key={c.name}
            className="fade-up group flex flex-col gap-5 border-b border-cream/10 py-7 transition-colors duration-500 hover:border-gold/40 sm:flex-row sm:items-center sm:justify-between"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="sm:max-w-md">
              <h3 className="font-display text-[28px] font-light leading-tight transition-all duration-500 group-hover:translate-x-2 group-hover:text-gold md:text-3xl">{c.name}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-cream/45">{c.desc}</p>
            </div>
            <div className="flex gap-2 sm:gap-3">
              {SIZES.map((s) => (
                <div key={s.k} className="flex flex-col items-center gap-1.5">
                  <span className="text-[9px] uppercase tracking-[0.22em] text-rose/80 sm:hidden">{s.label}</span>
                  <PriceBtn name={c.name} size={s.label} price={c[s.k]} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MenuPage() {
  const [tab, setTab] = useState<Category["id"]>(() => (sessionStorage.getItem("menuTab") as Category["id"]) || "chocolate");
  const [query, setQuery] = useState("");
  const cat = MENU.find((c) => c.id === tab)!;

  useEffect(() => {
    sessionStorage.removeItem("menuTab");
  }, []);

  return (
    <>
      <PageHero
        eyebrow="The Menu Card"
        script="flavours worth the wait"
        title={["Our", "Cake Menu"]}
        sub="Pastry, half-kilo and one-kilo prices straight from our in-store menu card. Build a list and send it to us on WhatsApp."
        image={img.display}
        pos="center 40%"
      />
      <div className="border-b border-gold/10 bg-coal py-6 text-cream/70">
        <Marquee items={["Pastry from ₹50", "Half kg from ₹350", "One kg from ₹600", "Fresh cream", "Chocolate truffle", "Indian sweet"]} className="[&_span.font-display]:!text-3xl" rev />
      </div>

      <section className="chalk relative min-h-screen pb-32">
        {/* tab bar */}
        <div className="sticky top-[var(--nav-h,70px)] z-40 border-b border-cream/10 bg-ink/85 backdrop-blur-xl transition-[top] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]">
          <div className="mx-auto flex max-w-[1500px] flex-col gap-4 px-6 py-4 md:flex-row md:items-center md:justify-between md:px-10">
            <div className="snap-x-hide flex gap-2 overflow-x-auto">
              {MENU.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setTab(c.id)}
                  className={`shrink-0 rounded-full border px-5 py-2.5 text-[12px] uppercase tracking-[0.2em] transition-all duration-500 ${
                    tab === c.id ? "border-gold bg-gold text-ink" : "border-cream/20 text-cream/70 hover:border-gold/60 hover:text-gold"
                  }`}
                >
                  {c.title}
                </button>
              ))}
            </div>
            <div className="relative">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a flavour…"
                className="w-full rounded-full border border-cream/15 bg-transparent px-5 py-2.5 text-sm text-cream outline-none transition-colors focus:border-gold md:w-64"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[1500px] px-6 pt-16 md:px-10 md:pt-24">
          <Reveal v="fade" className="mb-14 flex items-end gap-6">
            <h2 key={cat.id} className="fade-up font-display text-[clamp(40px,6vw,96px)] font-light italic leading-none text-cream">
              <span className="gold-text pr-3">{cat.title}</span>
            </h2>
            <span className="mb-3 hidden h-px flex-1 bg-gradient-to-r from-gold/50 to-transparent md:block" />
            <span className="mb-3 text-[11px] uppercase tracking-[0.3em] text-cream/45">{cat.cakes.length} flavours</span>
          </Reveal>
          <Board key={cat.id} cat={cat} query={query} />
        </div>
      </section>
    </>
  );
}
