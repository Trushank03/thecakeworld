import { useMemo, useState } from "react";
import { ALL_CAKES, MENU, SHOP, img, waLink } from "../data";
import { Lines, Reveal, WipeImage } from "../components/Reveal";
import { Eyebrow, GoldButton, PageHero, SectionHead } from "../components/ui";

const THEMES = [
  { id: "crimson", label: "Crimson", body: "#c41e3a", light: "#e8566e", trim: "#fff4f0", text: "#ffffff", dark: "#8d1128" },
  { id: "rose", label: "Rose", body: "#e98aa4", light: "#f8c5d3", trim: "#ffffff", text: "#ffffff", dark: "#c2607d" },
  { id: "cocoa", label: "Cocoa", body: "#3b2418", light: "#5c3a27", trim: "#f0bd3a", text: "#f0bd3a", dark: "#22130b" },
  { id: "cream", label: "Cream", body: "#f3e6cf", light: "#fffaf0", trim: "#e98aa4", text: "#8a1c33", dark: "#d7c19c" },
  { id: "gold", label: "Gold", body: "#e0a92c", light: "#ffd96a", trim: "#3b2418", text: "#3b2418", dark: "#a8791a" },
];
const OCCASIONS = ["Birthday", "1st Birthday", "Anniversary", "Kitty Party", "Wedding", "Baby Shower", "Just Because"];
const WEIGHTS = [0.5, 1, 2, 3];

function CakeSVG({ theme, tiers, message }: { theme: (typeof THEMES)[number]; tiers: number; message: string }) {
  const widths = [270, 205, 145];
  const H = 82;
  const base = 345;
  const msg = message.trim() || "Happy Birthday";
  const fs = Math.max(16, Math.min(34, 380 / Math.max(msg.length, 6)));
  const topY = base - H * tiers;
  return (
    <svg viewBox="0 0 400 440" className="h-full w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]">
      <defs>
        <linearGradient id="shade" x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.28" />
          <stop offset="0.28" stopColor="#fff" stopOpacity="0.1" />
          <stop offset="0.62" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.32" />
        </linearGradient>
        <radialGradient id="plate" cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#ffe9a6" />
          <stop offset="1" stopColor="#b98a1f" />
        </radialGradient>
        <radialGradient id="flame" cx="0.5" cy="0.7" r="0.6">
          <stop offset="0" stopColor="#fff7c2" />
          <stop offset="0.5" stopColor="#ffb938" />
          <stop offset="1" stopColor="#ff7a18" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* plate */}
      <ellipse cx="200" cy={base + 22} rx="185" ry="30" fill="url(#plate)" />
      <ellipse cx="200" cy={base + 16} rx="170" ry="22" fill="#0000001f" />

      {Array.from({ length: tiers }).map((_, k) => {
        const w = widths[k];
        const y = base - H * (k + 1);
        const x = 200 - w / 2;
        const cnt = Math.floor(w / 22);
        return (
          <g key={`${k}-${tiers}`} className="drop-in" style={{ animationDelay: `${(tiers - k) * 80}ms` }}>
            <ellipse cx="200" cy={y + H} rx={w / 2} ry="16" fill={theme.dark} />
            <rect x={x} y={y} width={w} height={H} fill={theme.body} />
            <ellipse cx="200" cy={y + H} rx={w / 2} ry="16" fill={theme.body} />
            <rect x={x} y={y} width={w} height={H} fill="url(#shade)" />
            <ellipse cx="200" cy={y + H} rx={w / 2} ry="16" fill="url(#shade)" opacity="0.7" />
            {/* drip trim */}
            <path
              d={`M${x} ${y} ${Array.from({ length: cnt }).map((_, i) => {
                const px = x + (w / cnt) * (i + 0.5);
                const d = 16 + ((i * 37) % 22);
                return `Q${px - w / cnt / 2 + 2} ${y + d} ${px} ${y + d} T${x + (w / cnt) * (i + 1)} ${y}`;
              }).join(" ")} Z`}
              fill={theme.trim}
              opacity="0.92"
            />
            <ellipse cx="200" cy={y} rx={w / 2} ry="16" fill={theme.light} />
            <ellipse cx="200" cy={y} rx={w / 2 - 6} ry="11" fill={theme.trim} opacity="0.35" />
            {/* pearls */}
            {Array.from({ length: cnt }).map((_, i) => {
              const t = (i + 0.5) / cnt;
              const px = x + 6 + (w - 12) * t;
              const py = y + H - 4 + Math.sin(t * Math.PI) * 14;
              return <circle key={i} cx={px} cy={py} r="4" fill={theme.trim} opacity="0.85" />;
            })}
          </g>
        );
      })}

      {/* message on bottom tier */}
      <text x="200" y={base - H / 2 + 12} textAnchor="middle" fontFamily="Yellowtail, cursive" fontSize={fs} fill={theme.text} style={{ paintOrder: "stroke" }}>
        {msg}
      </text>

      {/* rosettes + candle on top tier */}
      <g key={tiers} className="drop-in" style={{ animationDelay: "500ms" }}>
        {[-34, -12, 12, 34].map((dx, i) => (
          <circle key={i} cx={200 + dx} cy={topY + 2 + (i % 2) * 4} r="9" fill={theme.trim} />
        ))}
        <rect x="196" y={topY - 46} width="8" height="46" rx="3" fill="#f6b8c8" />
        <rect x="196" y={topY - 46} width="8" height="46" rx="3" fill="url(#shade)" />
        <ellipse cx="200" cy={topY - 62} rx="9" ry="16" fill="url(#flame)" style={{ transformOrigin: `200px ${topY - 48}px`, animation: "flick 1.4s ease-in-out infinite" }} />
      </g>
      <style>{`@keyframes flick{0%,100%{transform:scale(1,1) rotate(-2deg)}50%{transform:scale(0.9,1.12) rotate(3deg)}}`}</style>
    </svg>
  );
}

function Chip({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-[12px] uppercase tracking-[0.16em] transition-all duration-500 ${
        active ? "border-gold bg-gold text-ink" : "border-cream/20 text-cream/70 hover:border-gold/70 hover:text-gold"
      }`}
    >
      {children}
    </button>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-[11px] uppercase tracking-[0.3em] text-rose">{children}</p>;
}

function Builder() {
  const [occasion, setOccasion] = useState("Birthday");
  const [flavour, setFlavour] = useState("Black Velvet");
  const [weight, setWeight] = useState(1);
  const [tiers, setTiers] = useState(2);
  const [themeId, setThemeId] = useState("crimson");
  const [message, setMessage] = useState("Happy Birthday");
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");

  const theme = THEMES.find((t) => t.id === themeId)!;
  const cake = ALL_CAKES.find((c) => c.name === flavour)!;
  const base = Math.round(cake.kg * weight);

  const wa = useMemo(
    () =>
      waLink(
        `Hello The Cake World! I'd like a custom cake.\n\n` +
          `• Occasion: ${occasion}\n• Flavour: ${flavour}\n• Weight: ${weight} Kg\n• Tiers: ${tiers}\n• Colour theme: ${theme.label}\n• Message on cake: "${message}"\n` +
          (date ? `• Needed on: ${date}\n` : "") +
          (name ? `• Name: ${name}\n` : "") +
          (notes ? `• Notes: ${notes}\n` : "") +
          `\nBase cake estimate: ₹${base} (design to be confirmed). Please share the final quote.`
      ),
    [occasion, flavour, weight, tiers, theme, message, date, name, notes, base]
  );

  const input = "w-full rounded-xl border border-cream/15 bg-white/[0.03] px-4 py-3.5 text-sm text-cream outline-none transition-colors focus:border-gold";

  return (
    <section className="chalk relative overflow-x-clip py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <SectionHead eyebrow="Cake builder" script="play with it live" title={["Sketch your", <em key="c" className="gold-text pr-3">celebration cake</em>]} />

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          {/* preview */}
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="relative flex aspect-[4/4.4] items-center justify-center overflow-hidden rounded-[2rem] border border-gold/20 bg-gradient-to-b from-[#1d1511] to-[#0d0907] p-6">
                <div className="breathe absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full blur-[90px]" style={{ background: theme.body, opacity: 0.35 }} />
                <div className="relative h-full w-full"><CakeSVG theme={theme} tiers={tiers} message={message} /></div>
                <span className="absolute left-5 top-5 rounded-full border border-cream/20 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-cream/60">Live preview</span>
                <span className="absolute bottom-5 right-6 font-script text-2xl text-gold">{occasion}</span>
              </div>
              <p className="mt-4 text-center text-xs text-cream/40">An illustration to plan with — your real cake is hand-finished to your reference.</p>
            </div>
          </Reveal>

          {/* controls */}
          <Reveal delay={150} className="space-y-9 lg:col-span-7">
            <div>
              <Label>Occasion</Label>
              <div className="flex flex-wrap gap-2">
                {OCCASIONS.map((o) => (
                  <Chip
                    key={o}
                    active={occasion === o}
                    onClick={() => {
                      setOccasion(o);
                      setMessage(o === "Just Because" ? "Because you’re you" : o === "Kitty Party" ? "Kitty Party" : o === "1st Birthday" ? "Happy 1st Birthday" : `Happy ${o}`);
                    }}
                  >
                    {o}
                  </Chip>
                ))}
              </div>
            </div>

            <div className="grid gap-9 md:grid-cols-2">
              <div>
                <Label>Flavour (from our menu card)</Label>
                <select value={flavour} onChange={(e) => setFlavour(e.target.value)} className={`${input} appearance-none`}>
                  {MENU.map((c) => (
                    <optgroup key={c.id} label={c.title} className="bg-ink">
                      {c.cakes.map((k) => (
                        <option key={k.name} value={k.name} className="bg-ink">{k.name}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
              <div>
                <Label>Message on the cake</Label>
                <input value={message} maxLength={28} onChange={(e) => setMessage(e.target.value)} className={input} placeholder="Happy Birthday Aarav" />
              </div>
            </div>

            <div className="grid gap-9 md:grid-cols-2">
              <div>
                <Label>Weight</Label>
                <div className="flex flex-wrap gap-2">
                  {WEIGHTS.map((w) => (
                    <Chip key={w} active={weight === w} onClick={() => setWeight(w)}>{w} Kg</Chip>
                  ))}
                </div>
              </div>
              <div>
                <Label>Tiers</Label>
                <div className="flex gap-2">
                  {[1, 2, 3].map((t) => (
                    <Chip key={t} active={tiers === t} onClick={() => setTiers(t)}>{t} {t === 1 ? "tier" : "tiers"}</Chip>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <Label>Colour theme</Label>
              <div className="flex flex-wrap gap-4">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThemeId(t.id)}
                    className="group flex flex-col items-center gap-2"
                  >
                    <span
                      className={`block h-12 w-12 rounded-full border-2 transition-all duration-500 ${themeId === t.id ? "scale-110 border-gold shadow-[0_0_0_4px_rgba(240,189,58,0.18)]" : "border-transparent group-hover:scale-105"}`}
                      style={{ background: `linear-gradient(135deg, ${t.light}, ${t.body})` }}
                    />
                    <span className={`text-[10px] uppercase tracking-[0.2em] ${themeId === t.id ? "text-gold" : "text-cream/45"}`}>{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <input value={name} onChange={(e) => setName(e.target.value)} className={input} placeholder="Your name" />
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={`${input} [color-scheme:dark]`} />
            </div>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className={input} placeholder="Theme, characters, reference photo details, allergies…" />

            <div className="flex flex-col gap-6 rounded-3xl border border-gold/25 bg-gold/[0.04] p-7 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-cream/50">Base cake estimate</p>
                <p className="font-display text-5xl text-gold">₹{base}</p>
                <p className="mt-1 max-w-xs text-xs text-cream/40">{flavour} × {weight} Kg at our menu price. Tiers & decoration are quoted when you send the design.</p>
              </div>
              <a href={wa} target="_blank" rel="noreferrer"><GoldButton>Send design on WhatsApp</GoldButton></a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Occasions() {
  const items = [
    ["Little ones’ birthdays", "Character toppers, pearls and meringue kisses — like our red two-tier Minnie-and-Mickey favourite.", img.custom],
    ["Kitty parties & get-togethers", "Designs that make the whole table stop and take photos.", img.display],
    ["Anniversaries & weddings", "Glossy glazes, gold leaf, delicate piping and elegant tiers.", img.drip],
    ["Festive Indian flavours", "Rasmalai, Kaju Katli, Gulab Jamun — mithai you can slice.", img.indian],
  ] as const;
  return (
    <section className="relative bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <SectionHead eyebrow="What we make" script="for every kind of joy" title={["Made for", <em key="o" className="gold-text pr-3">your occasion</em>]} />
        <div className="mt-20 grid gap-x-10 gap-y-20 md:grid-cols-2">
          {items.map(([t, d, im], i) => (
            <div key={t} className={`group ${i % 2 ? "md:mt-24" : ""}`}>
              <WipeImage src={im} alt={t} delay={i * 80} className="aspect-[4/3] rounded-2xl" imgClass="transition-transform duration-[1800ms] group-hover:scale-105" />
              <Reveal delay={200}>
                <div className="mt-6 flex items-start justify-between gap-6 border-b border-cream/15 pb-6">
                  <div>
                    <h3 className="font-display text-3xl font-light">{t}</h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-cream/55">{d}</p>
                  </div>
                  <span className="font-display text-3xl italic text-gold/60">0{i + 1}</span>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Ask() {
  const [open, setOpen] = useState(0);
  const faq = [
    ["How do I place a custom order?", `Use the builder above and tap “Send design on WhatsApp”, or call us on ${SHOP.phoneDisplay}. We’ll confirm the design, final price and pickup or delivery.`],
    ["Can I bring a reference photo?", "Yes — send any reference picture, theme or character on WhatsApp and we’ll tell you how close we can get."],
    ["Which flavours can be customised?", "Any flavour on our menu card: chocolate, Indian-sweet and fresh-cream cakes."],
    ["What about delivery?", "Guests regularly mention on-time delivery. Share your area and date while ordering and we’ll confirm timing."],
  ];
  return (
    <section className="relative overflow-hidden bg-coal py-28">
      <div className="mx-auto grid max-w-[1300px] gap-14 px-6 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow>Good to know</Eyebrow>
          <Lines className="mt-6 font-display text-6xl font-light italic leading-none text-cream" lines={["Ask", "away."]} />
        </div>
        <div className="lg:col-span-8">
          {faq.map(([q, a], i) => (
            <div key={q} className="border-b border-cream/15">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left">
                <span className={`font-display text-2xl transition-colors md:text-3xl ${open === i ? "text-gold" : "text-cream"}`}>{q}</span>
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cream/25 transition-transform duration-500 ${open === i ? "rotate-45 border-gold text-gold" : ""}`}>+</span>
              </button>
              <div className={`grid transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${open === i ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden text-cream/60">{a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Custom() {
  return (
    <>
      <PageHero
        eyebrow="Custom Cake Studio"
        script="your story, in sponge & cream"
        title={["Cakes made", "just for you"]}
        sub="Birthdays, kitty parties, anniversaries — tell us the idea and we’ll turn it into something worth celebrating."
        image={img.custom}
        pos="center 30%"
      />
      <Builder />
      <Occasions />
      <Ask />
    </>
  );
}
