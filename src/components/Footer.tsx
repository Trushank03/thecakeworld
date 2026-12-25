import { Link } from "../router";
import { NAV, SHOP, img } from "../data";
import { Reveal } from "./Reveal";
import { Logo } from "./Logo";
import { Sparkles } from "./Sparkles";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/10 bg-coal">
      <img src={img.interior} alt="" className="absolute inset-0 h-full w-full object-cover opacity-[0.12]" />
      <div className="absolute inset-0 bg-gradient-to-b from-coal via-coal/90 to-ink" />
      <Sparkles count={26} />

      <div className="relative mx-auto max-w-[1500px] px-6 pb-10 pt-28 md:px-10">
        <Reveal className="text-center">
          <p className="font-script text-3xl text-rose md:text-4xl">sweet things are better shared</p>
          <h2 className="gold-text mt-4 font-display text-[clamp(52px,11vw,170px)] font-light italic leading-[0.9]">
            The Cake World
          </h2>
          <p className="mt-3 font-deva text-lg text-cream/50">{SHOP.nameDeva} (निळजे)</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/menu" className="btn-gold rounded-full bg-gold px-8 py-3.5 text-[12px] font-medium uppercase tracking-[0.24em] text-ink">
              <span className="relative z-10">Explore the menu</span>
            </Link>
            <Link to="/custom" className="rounded-full border border-cream/25 px-8 py-3.5 text-[12px] uppercase tracking-[0.24em] text-cream transition-colors hover:border-gold hover:text-gold">
              Design a cake
            </Link>
          </div>
        </Reveal>

        <div className="mt-28 grid gap-14 border-t border-cream/10 pt-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo size={84} spin />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/55">
              Fresh cream cakes, chocolate truffles, Indian sweet flavours and fully customised celebration cakes — baked in Nilaje, delivered across Kalyan.
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="mb-5 text-[11px] uppercase tracking-[0.3em] text-gold">Explore</h4>
            <ul className="space-y-3 text-sm text-cream/70">
              {[...NAV.slice(1), { to: "/visit", label: "Visit & Order" }].map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="link-u hover:text-gold">{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-5 text-[11px] uppercase tracking-[0.3em] text-gold">Find us</h4>
            <address className="text-sm not-italic leading-relaxed text-cream/70">
              {SHOP.address}
              <br />
              <span className="text-cream/45">{SHOP.landmark}</span>
            </address>
            <a href={SHOP.mapsLink} target="_blank" rel="noreferrer" className="link-u mt-4 inline-block text-sm text-gold">
              Get directions ↗
            </a>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-5 text-[11px] uppercase tracking-[0.3em] text-gold">Say hello</h4>
            <a href={`tel:${SHOP.phoneTel}`} className="font-display text-3xl text-cream transition-colors hover:text-gold">
              {SHOP.phoneDisplay}
            </a>
            <p className="mt-3 text-sm text-cream/55">Open · Closes {SHOP.closes}</p>
            <p className="text-sm text-cream/40">Christmas Day hours may differ</p>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-8 text-[11px] uppercase tracking-[0.25em] text-cream/35 md:flex-row">
          <span>© {new Date().getFullYear()} The Cake World · Nilaje, Kalyan</span>
          <span>Baked fresh · Made your way</span>
        </div>
      </div>
    </footer>
  );
}
