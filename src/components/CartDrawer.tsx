import { useCart } from "../cart";
import { SHOP, waLink } from "../data";

/** Floating pill (WhatsApp / your list) + slide-in drawer that sends the list to WhatsApp. */
export function FloatingOrder() {
  const { items, count, total, open, setOpen, inc, remove, clear } = useCart();

  const message = () =>
    `Hello The Cake World! I'd like to order:\n\n${items
      .map((i) => `• ${i.name} (${i.size}) × ${i.qty} — ₹${i.price * i.qty}`)
      .join("\n")}\n\nEstimated total: ₹${total}\n\nPlease confirm availability, delivery & timing. Thank you!`;

  return (
    <>
      <div className="fixed bottom-5 right-5 z-[60] md:bottom-8 md:right-8">
        {count > 0 ? (
          <button
            onClick={() => setOpen(true)}
            className="fade-up group flex items-center gap-3 rounded-full bg-gold py-3 pl-5 pr-3 text-ink shadow-[0_10px_50px_-10px_rgba(240,189,58,0.7)] transition-transform hover:scale-105"
          >
            <span className="text-[12px] font-medium uppercase tracking-[0.2em]">Your list</span>
            <span className="rounded-full bg-ink px-3 py-1 text-xs text-gold">
              {count} · ₹{total}
            </span>
          </button>
        ) : (
          <a
            href={waLink("Hello The Cake World! I'd like to enquire about a cake.")}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-3 rounded-full border border-gold/40 bg-ink/70 py-2.5 pl-4 pr-5 text-cream backdrop-blur-xl transition-all hover:border-gold hover:bg-ink"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
            </span>
            <span className="text-[11px] uppercase tracking-[0.22em]">Order on WhatsApp</span>
          </a>
        )}
      </div>

      <div
        className={`fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm transition-opacity duration-500 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setOpen(false)}
      />
      <aside
        className={`chalk fixed bottom-0 right-0 top-0 z-[110] flex w-full max-w-md flex-col border-l border-gold/20 transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-cream/10 px-7 py-6">
          <div>
            <p className="font-script text-2xl text-gold">Your cake list</p>
            <p className="text-xs text-cream/45">Prices as per our in-store menu card</p>
          </div>
          <button onClick={() => setOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-lg hover:border-gold hover:text-gold">
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-7 py-4">
          {items.length === 0 && <p className="py-16 text-center font-display text-xl italic text-cream/50">Nothing here yet — pick a cake from the menu.</p>}
          {items.map((i) => (
            <div key={i.key} className="flex items-center justify-between gap-4 border-b border-cream/10 py-5">
              <div>
                <p className="font-display text-xl text-cream">{i.name}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-gold-soft/70">{i.size} · ₹{i.price}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-full border border-cream/20">
                  <button className="h-8 w-8 hover:text-gold" onClick={() => inc(i.key, -1)}>−</button>
                  <span className="w-6 text-center text-sm">{i.qty}</span>
                  <button className="h-8 w-8 hover:text-gold" onClick={() => inc(i.key, 1)}>+</button>
                </div>
                <button className="text-xs text-cream/40 hover:text-berry" onClick={() => remove(i.key)}>remove</button>
              </div>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="border-t border-cream/10 px-7 py-6">
            <div className="mb-5 flex items-end justify-between">
              <span className="text-xs uppercase tracking-[0.25em] text-cream/50">Estimated total</span>
              <span className="font-display text-4xl text-gold">₹{total}</span>
            </div>
            <a
              href={waLink(message())}
              target="_blank"
              rel="noreferrer"
              className="btn-gold block rounded-full bg-gold py-4 text-center text-[12px] font-medium uppercase tracking-[0.25em] text-ink"
            >
              <span className="relative z-10">Send to {SHOP.phoneDisplay} on WhatsApp</span>
            </a>
            <button onClick={clear} className="mt-4 w-full text-center text-xs text-cream/40 hover:text-cream">Clear list</button>
          </div>
        )}
      </aside>
    </>
  );
}
