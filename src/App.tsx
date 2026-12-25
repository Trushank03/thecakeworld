import { useCallback, useEffect, useState } from "react";
import { RouterProvider, useRouter } from "./router";
import { CartProvider } from "./cart";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { Cursor } from "./components/Cursor";
import { Loader } from "./components/Loader";
import { FloatingOrder } from "./components/CartDrawer";
import Home from "./pages/Home";
import MenuPage from "./pages/Menu";
import Custom from "./pages/Custom";
import Gallery from "./pages/Gallery";
import Story from "./pages/Story";
import Reviews from "./pages/Reviews";
import Visit from "./pages/Visit";

const PAGES: Record<string, { el: () => React.ReactElement; title: string }> = {
  "/": { el: Home, title: "The Cake World · Nilaje, Kalyan — Fresh & Custom Cakes" },
  "/menu": { el: MenuPage, title: "Cake Menu & Prices · The Cake World" },
  "/custom": { el: Custom, title: "Custom Cake Studio · The Cake World" },
  "/gallery": { el: Gallery, title: "Gallery · The Cake World" },
  "/story": { el: Story, title: "Our Story · The Cake World" },
  "/reviews": { el: Reviews, title: "Reviews · The Cake World" },
  "/visit": { el: Visit, title: "Visit & Order · The Cake World" },
};

function Routes() {
  const { path } = useRouter();
  const page = PAGES[path] ?? PAGES["/"];
  const Page = page.el;
  useEffect(() => {
    document.title = page.title;
  }, [page]);
  return (
    <main key={path}>
      <Page />
    </main>
  );
}

export default function App() {
  const [stage, setStage] = useState<"loading" | "lift" | "done">("loading");
  const lift = useCallback(() => setStage("lift"), []);
  const done = useCallback(() => setStage("done"), []);

  useEffect(() => {
    document.body.style.overflow = stage === "done" ? "" : "hidden";
  }, [stage]);

  return (
    <RouterProvider>
      <CartProvider>
        <div className="grain relative">
          {stage !== "done" && <Loader onLift={lift} onDone={done} />}
          <Cursor />
          <Nav />
          {stage !== "loading" && <Routes />}
          <Footer />
          <FloatingOrder />
        </div>
      </CartProvider>
    </RouterProvider>
  );
}
