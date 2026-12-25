import { useEffect, useState } from "react";
import { Link, useRouter } from "../router";
import { NAV, SHOP } from "../data";
import { Logo } from "./Logo";

export function Nav() {
  const { path } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      const hide = y > last && y > 500 && !open;
      setScrolled(y > 40);
      setHidden(hide);
      document.documentElement.style.setProperty("--nav-h", hide ? "0px" : "70px");
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[70] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${scrolled ? "bg-ink/70 py-3 backdrop-blur-xl" : "bg-transparent py-6"}`}
      >
        <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent transition-opacity duration-700 ${scrolled ? "opacity-100" : "opacity-0"}`} />
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 md:px-10">
          <Link to="/" aria-label="The Cake World home" className="flex items-center gap-3">
            <Logo size={scrolled ? 46 : 56} />
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-xl tracking-wide text-cream">The Cake World</span>
              <span className="mt-1 text-[10px] uppercase tracking-[0.35em] text-gold-soft/70">Nilaje · Kalyan</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={`link-u pb-1 text-[12.5px] uppercase tracking-[0.22em] transition-colors hover:text-gold ${
                  path === n.to ? "active text-gold" : "text-cream/80"
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              to="/visit"
              className="btn-gold hidden rounded-full border border-gold/60 px-6 py-2.5 text-[12px] uppercase tracking-[0.22em] text-gold transition-colors duration-500 hover:text-ink md:inline-block"
            >
              <span className="relative z-10">Visit &amp; Order</span>
            </Link>
            <button
              aria-label="Menu"
              onClick={() => setOpen((o) => !o)}
              className="relative z-[75] flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-full border border-cream/20 lg:hidden"
            >
              <span className={`h-px w-5 bg-cream transition-transform duration-500 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
              <span className={`h-px w-5 bg-cream transition-transform duration-500 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      {/* mobile overlay */}
      <div
        className={`fixed inset-0 z-[65] bg-ink transition-[clip-path] duration-[900ms] ease-[cubic-bezier(0.77,0,0.175,1)] lg:hidden ${
          open ? "[clip-path:circle(150%_at_90%_5%)]" : "[clip-path:circle(0%_at_90%_5%)]"
        }`}
      >
        <div className="absolute inset-0 opacity-60" style={{ background: "radial-gradient(60% 50% at 80% 90%, rgba(196,30,58,.25), transparent), radial-gradient(60% 50% at 10% 10%, rgba(240,189,58,.16), transparent)" }} />
        <div className="relative flex h-full flex-col justify-center px-8">
          {[...NAV, { to: "/visit", label: "Visit & Order" }].map((n, i) => (
            <Link
              key={n.to}
              to={n.to}
              className="overflow-hidden py-1.5 font-display text-[44px] leading-tight text-cream"
            >
              <span
                className="block transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: open ? "none" : "translateY(110%)", transitionDelay: open ? `${300 + i * 70}ms` : "0ms" }}
              >
                <span className="mr-4 align-middle font-sans text-xs tracking-[0.3em] text-gold/70">0{i + 1}</span>
                <span className={path === n.to ? "italic text-gold" : ""}>{n.label}</span>
              </span>
            </Link>
          ))}
          <div className="mt-10 text-sm text-cream/60">
            <div>{SHOP.phoneDisplay}</div>
            <div>Closes {SHOP.closes}</div>
          </div>
        </div>
      </div>
    </>
  );
}
