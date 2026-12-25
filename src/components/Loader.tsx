import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { Sparkles } from "./Sparkles";

/** First-visit intro: the gold medallion glows, then the curtain lifts. */
export function Loader({ onLift, onDone }: { onLift: () => void; onDone: () => void }) {
  const [phase, setPhase] = useState<"show" | "lift">("show");

  useEffect(() => {
    const a = window.setTimeout(() => {
      setPhase("lift");
      onLift();
    }, 2300);
    const b = window.setTimeout(onDone, 3400);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [onLift, onDone]);

  return (
    <div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink"
      style={{
        transform: phase === "lift" ? "translateY(-100%)" : "none",
        transition: "transform 1s cubic-bezier(0.77,0,0.175,1)",
      }}
    >
      <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 48%, rgba(240,189,58,0.2), transparent 50%)" }} />
      <Sparkles count={40} />
      <div className="fade-up relative" style={{ animationDelay: "0.2s" }}>
        <div className="absolute -inset-10 rounded-full bg-gold/20 blur-3xl breathe" />
        <Logo size={150} spin />
      </div>
      <div className="fade-up relative mt-10 text-center" style={{ animationDelay: "0.9s" }}>
        <p className="font-display text-2xl italic tracking-wide text-cream/80">Baking something beautiful…</p>
        <div className="mx-auto mt-6 h-px w-48 overflow-hidden bg-cream/10">
          <div className="h-full origin-left bg-gold" style={{ animation: "loadbar 2.1s cubic-bezier(0.65,0,0.35,1) forwards" }} />
        </div>
      </div>
      <style>{`@keyframes loadbar { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
    </div>
  );
}
