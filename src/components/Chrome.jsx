import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaArrowUp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { lockScroll, scrollToTarget, useApp } from "../App.jsx";
import { CONTACT } from "../config.js";
import { useReveals } from "../motion.js";

export function Preloader({ onDone }) {
  const ref = useRef(null);
  const [gone, setGone] = useState(false);
  useGSAP(() => {
    const finish = () => { setGone(true); lockScroll(false); onDone(); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
    lockScroll(true);
    const n = { v: 0 };
    const num = ref.current.querySelector(".pre-num");
    gsap.timeline({ onComplete: finish })
      .from(".pre-logo", { scale: 0.7, autoAlpha: 0, duration: 0.6, ease: "back.out(2)" })
      .to(n, { v: 100, duration: 1.1, ease: "power2.inOut", onUpdate: () => (num.textContent = Math.round(n.v)) }, 0.1)
      .to(".pre-bar i", { scaleX: 1, duration: 1.1, ease: "power2.inOut" }, 0.1)
      .to(".pre-inner", { y: -60, autoAlpha: 0, duration: 0.4 })
      .to(".pre-panel", { yPercent: -100, duration: 0.8, stagger: 0.1, ease: "expo.inOut" }, "-=0.1")
      .add(onDone, "-=0.6");
  }, { scope: ref });
  if (gone) return null;
  return (
    <div className="pre" ref={ref}>
      <div className="pre-panel p2" />
      <div className="pre-panel p1">
        <div className="pre-inner">
          <img className="pre-logo" src="/img/logo.png" alt="My Call Insurance" />
          <div className="pre-bar"><i /></div>
          <div className="pre-num">0</div>
        </div>
      </div>
    </div>
  );
}

export function ScrollProgress() {
  const bar = useRef(null);
  useGSAP(() => {
    gsap.to(bar.current, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
  });
  return <div className="progress"><i ref={bar} /></div>;
}

export function LangToggle() {
  const { lang, setLang } = useApp();
  return (
    <div className={`lang ${lang}`} role="group" aria-label="Idioma / Language">
      <i />
      {[["es", "ES", "/img/flag-es.svg", "Español"], ["en", "EN", "/img/flag-us.svg", "English"]].map(([code, label, flag, name]) => (
        <button key={code} onClick={() => setLang(code)} aria-pressed={lang === code} title={name}>
          <img src={flag} alt="" />{label}
        </button>
      ))}
    </div>
  );
}

const socials = [
  ["Instagram", CONTACT.instagram, <FaInstagram />],
  ["Facebook", CONTACT.facebook, <FaFacebookF />],
  ["LinkedIn", CONTACT.linkedin, <FaLinkedinIn />],
  ["Email", `mailto:${CONTACT.email}`, <MdEmail />],
];
export const Socials = () => (
  <div className="socials">
    {socials.map(([label, href, icon]) => (
      <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>{icon}</a>
    ))}
  </div>
);

export function Navbar() {
  const { t } = useApp();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    let last = scrollY;
    const on = () => {
      setSolid(scrollY > 40);
      if (Math.abs(scrollY - last) > 8) { setHidden(scrollY > last && scrollY > 500); last = scrollY; }
    };
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => { lockScroll(open); return () => open && lockScroll(false); }, [open]);
  useEffect(() => setOpen(false), [pathname]);

  const links = [
    ["/", t.nav.home], ["/#services", t.nav.services], ["/value", t.nav.value],
    ["/agents", t.nav.agents], ["/principles", t.nav.principles],
  ];
  const go = (to) => (e) => {
    setOpen(false);
    lockScroll(false);
    if (pathname === "/" && to.startsWith("/#")) { e.preventDefault(); scrollToTarget(to.slice(1)); }
    else if (pathname === to) { e.preventDefault(); scrollToTarget(0); }
  };
  const items = links.map(([to, label], i) =>
    to.includes("#")
      ? <Link key={to} to={to} onClick={go(to)} style={{ "--i": i }}>{label}</Link>
      : <NavLink key={to} to={to} end onClick={go(to)} style={{ "--i": i }}>{label}</NavLink>
  );

  return (
    <>
      <header className={`nav ${solid ? "solid" : ""} ${hidden && !open ? "away" : ""}`}>
        <Link to="/" onClick={go("/")} className="brand"><img src="/img/logo.png" alt="My Call Insurance" /></Link>
        <nav className="nav-links">{items}</nav>
        <div className="nav-end">
          <LangToggle />
          <Link to="/#contact" onClick={go("/#contact")} className="btn small nav-cta"><span>{t.nav.contact}</span></Link>
          <button className={`burger ${open ? "x" : ""}`} onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}><i /><i /><i /></button>
        </div>
      </header>
      <div className={`menu ${open ? "open" : ""}`} inert={!open}>
        {items}
        <Link to="/#contact" onClick={go("/#contact")} style={{ "--i": 5 }}>{t.nav.contact}</Link>
        <Socials />
      </div>
    </>
  );
}

export function Footer() {
  const { t } = useApp();
  const ref = useRef(null);
  useReveals(ref);
  useGSAP(() => {
    gsap.from(".giant span", { yPercent: 100, stagger: 0.05, ease: "none", scrollTrigger: { trigger: ".giant", start: "top bottom", end: "bottom bottom", scrub: 1 } });
  }, { scope: ref });
  return (
    <footer ref={ref} className="footer">
      <div className="wrap footer-grid">
        <div data-reveal="up">
          <img className="footer-logo" src="/img/logo.png" alt="My Call Insurance" />
          <p>{t.footer.desc}</p>
          <Socials />
        </div>
        <div data-reveal="up" data-delay="0.1">
          <h4>{t.footer.links}</h4>
          <Link to="/value">{t.nav.value}</Link>
          <Link to="/agents">{t.nav.agents}</Link>
          <Link to="/principles">{t.nav.principles}</Link>
          <Link to="/privacy-policy">{t.footer.privacy}</Link>
        </div>
        <div data-reveal="up" data-delay="0.2">
          <h4>{t.footer.contact}</h4>
          <a href={CONTACT.tel}>{CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={CONTACT.maps} target="_blank" rel="noreferrer">{CONTACT.address}</a>
        </div>
      </div>
      <div className="giant" aria-hidden="true">{[..."MY CALL"].map((c, i) => <span key={i}>{c === " " ? "\u00a0" : c}</span>)}</div>
      <div className="wrap legal">
        <p>{t.disclaimer}</p>
        <p>{t.footer.legal}</p>
        <p>© {new Date().getFullYear()} My Call Insurance Agency. {t.footer.rights}</p>
      </div>
      <button className="to-top" onClick={() => scrollToTarget(0)}><FaArrowUp /> {t.footer.top}</button>
    </footer>
  );
}
