import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from "react";
import { Logo } from "./components/Logo";

type Ctx = { path: string; go: (to: string) => void };
const RouterCtx = createContext<Ctx>({ path: "/", go: () => {} });

const readPath = () => {
  const h = window.location.hash.replace(/^#/, "");
  return h.startsWith("/") ? h.split("?")[0] : "/";
};

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(readPath);
  const [phase, setPhase] = useState<"idle" | "in" | "out">("idle");
  const busy = useRef(false);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const onHash = () => {
      setPath(readPath());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const go = useCallback(
    (to: string) => {
      if (busy.current) return;
      if (to === readPath()) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      busy.current = true;
      setPhase("in");
      window.setTimeout(() => {
        window.location.hash = to;
        window.scrollTo(0, 0);
        setPhase("out");
        window.setTimeout(() => {
          setPhase("idle");
          busy.current = false;
        }, 900);
      }, 750);
    },
    []
  );

  const style: React.CSSProperties =
    phase === "idle"
      ? { transform: "translateY(100%)", transition: "none" }
      : phase === "in"
      ? { transform: "translateY(0)", transition: "transform 0.75s cubic-bezier(0.77,0,0.175,1)" }
      : { transform: "translateY(-100%)", transition: "transform 0.9s cubic-bezier(0.77,0,0.175,1)" };

  return (
    <RouterCtx.Provider value={{ path, go }}>
      {children}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[120] flex items-center justify-center bg-gradient-to-b from-[#14100c] to-[#0b0806]"
        style={{ ...style, pointerEvents: phase === "idle" ? "none" : "all" }}
      >
        <div className="absolute inset-0 opacity-70" style={{ background: "radial-gradient(circle at 50% 50%, rgba(240,189,58,0.18), transparent 55%)" }} />
        <div
          className="relative transition-all duration-700"
          style={{ opacity: phase === "in" ? 1 : phase === "out" ? 0 : 0, transform: phase === "in" ? "scale(1)" : "scale(0.9)" }}
        >
          <Logo size={110} />
        </div>
      </div>
    </RouterCtx.Provider>
  );
}

export const useRouter = () => useContext(RouterCtx);

export function Link({
  to,
  children,
  onClick,
  ...rest
}: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { go } = useRouter();
  return (
    <a
      href={`#${to}`}
      onClick={(e) => {
        e.preventDefault();
        onClick?.(e);
        go(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
