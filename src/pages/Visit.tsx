import { useState } from "react";
import { SHOP, img, waLink } from "../data";
import { Reveal } from "../components/Reveal";
import { GoldButton, PageHero, SectionHead } from "../components/ui";

const INFO = [
  { k: "Address", v: SHOP.address, s: SHOP.landmark },
  { k: "Hours", v: `Open · Closes ${SHOP.closes}`, s: "Christmas Day might affect these hours" },
  { k: "Call", v: SHOP.phoneDisplay, s: "Tap to call", href: `tel:${SHOP.phoneTel}` },
  { k: "Price range", v: SHOP.priceRange, s: "Reported by 18 people" },
];

export default function Visit() {
  const [f, setF] = useState({ name: "", phone: "", kind: "Cake order", date: "", msg: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF((s) => ({ ...s, [k]: e.target.value }));
  const input = "w-full rounded-xl border border-cream/15 bg-white/[0.03] px-4 py-3.5 text-sm text-cream outline-none transition-colors focus:border-gold";

  const href = waLink(
    `Hello The Cake World!\n\nType: ${f.kind}\nName: ${f.name || "-"}\nPhone: ${f.phone || "-"}\nDate needed: ${f.date || "-"}\n\n${f.msg || ""}`
  );

  return (
    <>
      <PageHero eyebrow="Visit & Order" script="the door’s open" title={["Come", "say hello"]} sub="Drop by the shop in Nilaje, call us, or send your order straight to WhatsApp." image={img.display} pos="center 60%" />

      <section className="bg-ink py-24 md:py-32">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10">
          <div className="grid border-y border-cream/10 md:grid-cols-2 lg:grid-cols-4">
            {INFO.map((x, i) => {
              const inner = (
                <>
                  <p className="text-[11px] uppercase tracking-[0.3em] text-rose">{x.k}</p>
                  <p className="mt-4 font-display text-2xl font-light leading-snug transition-colors group-hover:text-gold md:text-[28px]">{x.v}</p>
                  <p className="mt-3 text-sm text-cream/45">{x.s}</p>
                </>
              );
              return (
                <Reveal key={x.k} delay={i * 90} className="group border-b border-cream/10 p-8 last:border-0 md:border-r md:p-10 lg:border-b-0 lg:last:border-r-0">
                  {x.href ? <a href={x.href}>{inner}</a> : inner}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="chalk relative overflow-hidden py-24 md:py-36">
        <div className="mx-auto grid max-w-[1500px] gap-16 px-6 md:px-10 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Enquiry" script="we reply fast" title={["Order or", <em key="a" className="gold-text pr-3">enquire</em>]} />
            <Reveal delay={150}>
              <form
                className="mt-12 space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  window.open(href, "_blank");
                }}
              >
                <div className="grid gap-5 md:grid-cols-2">
                  <input className={input} placeholder="Your name" value={f.name} onChange={set("name")} required />
                  <input className={input} placeholder="Phone number" inputMode="tel" value={f.phone} onChange={set("phone")} />
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <select className={`${input} appearance-none`} value={f.kind} onChange={set("kind")}>
                    {["Cake order", "Custom cake", "Pastries", "Bulk / party order", "Something else"].map((o) => (
                      <option key={o} className="bg-ink">{o}</option>
                    ))}
                  </select>
                  <input type="date" className={`${input} [color-scheme:dark]`} value={f.date} onChange={set("date")} />
                </div>
                <textarea rows={5} className={input} placeholder="Flavour, weight, message on cake, delivery area…" value={f.msg} onChange={set("msg")} />
                <button type="submit"><GoldButton>Send on WhatsApp</GoldButton></button>
                <p className="text-xs text-cream/35">This opens WhatsApp with your message ready to send to {SHOP.phoneDisplay}.</p>
              </form>
            </Reveal>
          </div>

          <Reveal delay={200} v="scale">
            <div className="map-dark relative h-full min-h-[460px] overflow-hidden rounded-[2rem] border border-gold/25">
              <iframe title="The Cake World on Google Maps" src={SHOP.mapsEmbed} className="absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              <div className="pointer-events-none absolute inset-0 rounded-[2rem] shadow-[inset_0_0_80px_rgba(11,8,6,0.8)]" />
              <a href={SHOP.mapsLink} target="_blank" rel="noreferrer" className="absolute bottom-5 left-5 rounded-full bg-gold px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-ink transition-transform hover:scale-105">
                Get directions ↗
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-24 text-center">
        <Reveal>
          <p className="font-script text-3xl text-rose">find us by plus code</p>
          <p className="mt-3 font-display text-[clamp(36px,6vw,84px)] font-light italic text-gold">{SHOP.plusCode}</p>
          <p className="mt-2 text-sm text-cream/45">{SHOP.landmark}, Kalyan</p>
        </Reveal>
      </section>
    </>
  );
}
