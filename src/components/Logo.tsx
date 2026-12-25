/** Gold medallion in the style of the shop's menu-card logo. */
export function Logo({ size = 56, spin = false }: { size?: number; spin?: boolean }) {
  return (
    <div
      className="relative flex shrink-0 items-center justify-center rounded-full"
      style={{
        width: size,
        height: size,
        background:
          "radial-gradient(circle at 32% 28%, #ffe28a 0%, #f2c230 45%, #c9921a 100%)",
        boxShadow: "0 0 0 1px rgba(255,235,170,.5) inset, 0 10px 40px -8px rgba(240,189,58,.55)",
      }}
    >
      {spin && (
        <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0" aria-hidden>
          <defs>
            <path id="ring" d="M50,50 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
          </defs>
          <text fontSize="6.4" letterSpacing="3.1" fill="#1a1208" fontFamily="Jost" fontWeight="500">
            <textPath href="#ring">NILAJE · KALYAN · FRESH CAKES · CUSTOM CAKES ·</textPath>
          </text>
        </svg>
      )}
      <div className="text-center leading-[0.82] text-[#17100a]" style={{ fontFamily: "var(--font-script)" }}>
        <div style={{ fontSize: size * 0.3 }}>The</div>
        <div style={{ fontSize: size * 0.34 }}>Cake</div>
        <div style={{ fontSize: size * 0.2, letterSpacing: "0.02em" }}>world</div>
      </div>
    </div>
  );
}
