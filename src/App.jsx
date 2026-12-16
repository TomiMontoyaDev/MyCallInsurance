import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./motion.js";
import { content } from "./content.js";
import { Navbar, Footer, Preloader, ScrollProgress } from "./components/Chrome.jsx";
import { ContactDock, Popup, QuoteModal } from "./components/Overlays.jsx";
import Home from "./pages/Home.jsx";
import { Value, Agents, Principles, Privacy } from "./pages/Pages.jsx";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const initialLang = () => {
  const q = new URLSearchParams(location.search).get("lang");
  let saved;
  try { saved = localStorage.getItem("mci-lang"); } catch { /* almacenamiento bloqueado */ }
  const l = q || saved || (navigator.language?.startsWith("en") ? "en" : "es");
  return l === "en" ? "en" : "es";
};

let lenis;
export const scrollToTarget = (target, immediate = false) => {
  if (lenis) lenis.scrollTo(target, { immediate, duration: 1.6, force: true });
  else if (typeof target === "number") window.scrollTo(0, target);
  else document.querySelector(target)?.scrollIntoView();
};
export const lockScroll = (on) => {
  document.documentElement.classList.toggle("locked", on);
  on ? lenis?.stop() : lenis?.start();
};

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const [ready, setReady] = useState(false);
  const [quote, setQuote] = useState(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("mci-lang", lang); } catch { /* opcional */ }
  }, [lang]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(raf); lenis.destroy(); lenis = null; };
  }, []);

  // Al cambiar de página o idioma: recalcular animaciones y colocar el scroll
  useEffect(() => {
    if (!hash) scrollToTarget(0, true);
    const id = setTimeout(() => {
      ScrollTrigger.refresh();
      if (hash && document.querySelector(hash)) scrollToTarget(hash);
    }, 150);
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => clearTimeout(id);
  }, [pathname, hash, lang]);

  const done = useCallback(() => setReady(true), []);
  const t = content[lang];

  return (
    <Ctx.Provider value={{ t, lang, setLang, ready, openQuote: setQuote }}>
      <Preloader onDone={done} />
      <ScrollProgress />
      <Navbar />
      <main key={lang + pathname}>
        <Routes>
          <Route path="/value" element={<Value />} />
          <Route path="/agents" element={<Agents />} />
          <Route path="/principles" element={<Principles />} />
          <Route path="/privacy-policy" element={<Privacy />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer key={"f" + lang + pathname} />
      <ContactDock />
      <Popup />
      <QuoteModal topic={quote} onClose={() => setQuote(null)} />
    </Ctx.Provider>
  );
}
