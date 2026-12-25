import { useCallback, useEffect, useState } from "react";
import { img } from "../data";
import { Reveal } from "../components/Reveal";
import { PageHero } from "../components/ui";

const ITEMS = [
  { src: img.drip, title: "Chocolate drip", cat: "Chocolate", ar: "aspect-[4/5]" },
  { src: img.custom, title: "Red two-tier celebration", cat: "Celebration", ar: "aspect-square" },
  { src: img.display, title: "The display case", cat: "Shop", ar: "aspect-[4/3]" },
  { src: img.indian, title: "Rasmalai cake", cat: "Indian Sweet", ar: "aspect-[4/5]" },
  { src: img.fresh, title: "Fresh cream & berries", cat: "Fresh Cream", ar: "aspect-square" },
  { src: img.hero, title: "Truffle by candlelight", cat: "Chocolate", ar: "aspect-[16/10]" },
  { src: img.baker, title: "Piping rosettes", cat: "Shop", ar: "aspect-[4/5]" },
  { src: img.pastry, title: "Pastry slices", cat: "Fresh Cream", ar: "aspect-square" },
  { src: img.redvelvet, title: "Red velvet", cat: "Indian Sweet", ar: "aspect-[4/5]" },
  { src: img.interior, title: "Evenings at the café", cat: "Shop", ar: "aspect-[4/5]" },
];
const FILTERS = ["All", "Chocolate", "Fresh Cream", "Indian Sweet", "Celebration", "Shop"];

export default function Gallery() {
  const [f, setF] = useState("All");
  const [lb, setLb] = useState<number | null>(null);
  const list = ITEMS.filter((i) => f === "All" || i.cat === f);

  const step = useCallback((d: number) => setLb((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (lb === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLb(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [lb, step]);

  return (
    <>
      <PageHero eyebrow="The Gallery" script="a feast for the eyes" title={["Moments", "in cream"]} sub="A look at the cakes, the counter and the little details that make The Cake World." image={img.interior} pos="center 55%" />

      <section className="bg-ink pb-32 pt-16">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10">
          <div className="snap-x-hide mb-14 flex gap-2 overflow-x-auto">
            {FILTERS.map((x) => (
              <button
                key={x}
                onClick={() => setF(x)}
                className={`shrink-0 rounded-full border px-6 py-2.5 text-[12px] uppercase tracking-[0.2em] transition-all duration-500 ${f === x ? "border-gold bg-gold text-ink" : "border-cream/20 text-cream/70 hover:border-gold hover:text-gold"}`}
              >
                {x}
              </button>
            ))}
          </div>

          <div key={f} className="columns-1 gap-6 sm:columns-2 lg:columns-3">
            {list.map((it, i) => (
              <Reveal key={it.src} delay={(i % 3) * 100} className="mb-6 break-inside-avoid">
                <button onClick={() => setLb(i)} className="group relative block w-full overflow-hidden rounded-2xl" data-hover>
                  <div className={`${it.ar} w-full overflow-hidden`}>
                    <img src={it.src} alt={it.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110" />
                  </div>
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/90 via-ink/10 to-transparent p-6 text-left opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-gold">{it.cat}</span>
                    <span className="translate-y-3 font-display text-2xl transition-transform duration-700 group-hover:translate-y-0">{it.title}</span>
                  </div>
                  <span className="absolute right-4 top-4 flex h-10 w-10 scale-50 items-center justify-center rounded-full bg-ink/60 text-gold opacity-0 backdrop-blur transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">⤢</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {lb !== null && list[lb] && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-md md:p-10" onClick={() => setLb(null)}>
          <button className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full border border-cream/25 text-2xl hover:border-gold hover:text-gold" onClick={() => setLb(null)}>×</button>
          <button className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream/25 hover:border-gold hover:text-gold md:left-8" onClick={(e) => { e.stopPropagation(); step(-1); }}>←</button>
          <button className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream/25 hover:border-gold hover:text-gold md:right-8" onClick={(e) => { e.stopPropagation(); step(1); }}>→</button>
          <figure key={lb} className="fade-up max-h-full text-center" onClick={(e) => e.stopPropagation()}>
            <img src={list[lb].src} alt={list[lb].title} className="mx-auto max-h-[78vh] max-w-full rounded-xl object-contain shadow-2xl" />
            <figcaption className="mt-5">
              <span className="font-script text-3xl text-gold">{list[lb].title}</span>
              <span className="ml-4 text-[11px] uppercase tracking-[0.3em] text-cream/45">{lb + 1} / {list.length}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
