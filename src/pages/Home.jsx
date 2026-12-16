import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FaPhoneAlt } from "react-icons/fa";
import { useApp, scrollToTarget } from "../App.jsx";
import { CONTACT } from "../config.js";
import { MOTION, useReveals } from "../motion.js";
import { Magnetic, Split, Words } from "../components/ui.jsx";
import { Services, Benefits, Steps, TeamPreview, Carriers, Reviews, CTA, Contact } from "../components/Sections.jsx";

/* Portada tipo cine: la foto en una ventana crece hasta llenar la pantalla con el scroll */
function Hero() {
  const { t, ready } = useApp();
  const ref = useRef(null);
  const h = t.hero;

  // Entrada (cuando termina la pantalla de carga)
  useGSAP(() => {
    if (!ready) return;
    gsap.matchMedia().add(MOTION, () => {
      gsap.from(".hero-copy .ch", { yPercent: 120, rotate: 10, duration: 1, stagger: 0.016, ease: "power4.out" });
      gsap.from(".hero-fade", { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.12, delay: 0.4, ease: "power3.out", clearProps: "transform" });
      gsap.from(".hero-media img", { scale: 1.5, duration: 2, ease: "expo.out" });
      gsap.from(".hero-chip", { scale: 0, duration: 0.8, stagger: 0.2, delay: 1, ease: "back.out(2)" });
    });
  }, { scope: ref, dependencies: [ready] });

  useGSAP(() => {
    gsap.matchMedia().add({ wide: `(min-width: 900px) and ${MOTION}`, narrow: `(max-width: 899px) and ${MOTION}` }, (c) => {
      const from = c.conditions.wide ? { left: "55%", top: "17%", width: "40%", height: "73%", borderRadius: 40 } : { left: "6%", top: "66%", width: "88%", height: "31%", borderRadius: 28 };
      gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top top", end: "+=170%", pin: true, scrub: 0.8 } })
        .fromTo(".hero-media", from, { left: "0%", top: "0%", width: "100%", height: "100%", borderRadius: 0, duration: 1, ease: "power2.inOut" }, 0)
        .to(".hero-copy", { yPercent: -18, autoAlpha: 0, duration: 0.45 }, 0)
        .to(".hero-chips, .scroll-hint", { autoAlpha: 0, duration: 0.2 }, 0)
        .fromTo(".hero-shade", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0.7)
        .fromTo(".hero-after", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, 0.8)
        .from(".hero-after .ch", { yPercent: 120, stagger: 0.012, duration: 0.3 }, 0.8)
        .from(".hero-after > p:not(.split), .hero-after .btn", { y: 40, autoAlpha: 0, stagger: 0.1, duration: 0.3 }, 1.15)
        .to({}, { duration: 0.35 });
    });
  }, { scope: ref });

  return (
    <section className="hero" ref={ref}>
      <div className="blob b1" /><div className="blob b2" />
      <div className="hero-copy">
        <p className="kicker hero-fade">{h.kicker}</p>
        <h1><Split as="span" text={h.line1} /> <Split as="span" text={h.line2} className="accent" /></h1>
        <p className="lead hero-fade">{h.p1}</p>
        <p className="hero-p2 hero-fade">{h.p2}</p>
        <p className="consult hero-fade">{h.consult}</p>
        <div className="row hero-fade">
          <Magnetic href={CONTACT.tel} className="light"><FaPhoneAlt /> {h.call}</Magnetic>
          <Magnetic as="button" className="ghost" onClick={() => scrollToTarget("#services")}>{h.services}</Magnetic>
        </div>
      </div>
      <div className="hero-media">
        <picture>
          <source media="(max-width: 899px)" srcSet="/img/hug.webp" />
          <img src="/img/trio.webp" alt="Mary Bornachera, Carlos Montoya, Lina Montoya Carrillo" />
        </picture>
        <div className="hero-shade" />
      </div>
      <div className="hero-chips">
        <div className="hero-chip c1">★★★★★ Google</div>
        <div className="hero-chip c2">One call does it all</div>
      </div>
      <div className="hero-after">
        <Split text={h.expandTitle} />
        <Split as="p" text={h.expandAccent} className="script" />
        <p>{h.expandText}</p>
        <Magnetic href={CONTACT.tel} className="light"><FaPhoneAlt /> {CONTACT.phone}</Magnetic>
      </div>
      <div className="scroll-hint"><i />{h.scroll}</div>
    </section>
  );
}

/* Cinta que acelera y se inclina según la velocidad del scroll */
function Marquee() {
  const { t } = useApp();
  const ref = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const loop = gsap.to(".mq-track", { xPercent: -50, duration: 28, ease: "none", repeat: -1 });
      const skew = gsap.quickTo(".mq-track", "skewX", { duration: 0.4 });
      const settle = gsap.delayedCall(0.2, () => {
        skew(0);
        gsap.to(loop, { timeScale: 1, duration: 0.8, overwrite: true });
      }).pause();
      ScrollTrigger.create({
        onUpdate: (s) => {
          const v = gsap.utils.clamp(-3000, 3000, s.getVelocity());
          skew(-v / 250);
          loop.timeScale(1 + Math.abs(v) / 400);
          settle.restart(true);
        },
      });
    });
  }, { scope: ref });
  const words = [...t.marquee, ...t.marquee];
  return (
    <div className="marquee" ref={ref} aria-hidden="true">
      <div className="mq-track">{words.map((w, i) => <span key={i}>{w}<b>✦</b></span>)}</div>
    </div>
  );
}

function Mission() {
  const { t } = useApp();
  return (
    <section className="mission">
      <div className="wrap mission-grid">
        <div className="mission-photos">
          <div className="ph ph1" data-reveal="clip"><img src="/img/jacket.webp" alt="" /></div>
          <div className="ph2-move" data-parallax="0.18"><div className="ph ph2" data-reveal="clip"><img src="/img/care.webp" alt="" /></div></div>
          <div className="stamp" data-reveal="up">
            <svg viewBox="0 0 120 120"><path id="circ" fill="none" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1 -90 0" /><text><textPath href="#circ" textLength="278">ONE CALL DOES IT ALL • MY CALL •</textPath></text></svg>
            <img src="/img/mark.png" alt="" />
          </div>
        </div>
        <div>
          <Split text={t.mission.title} data-reveal="chars" />
          <Words text={t.mission.text} className="big" />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const ref = useRef(null);
  useReveals(ref);
  return (
    <div ref={ref}>
      <Hero />
      <Marquee />
      <Services />
      <Mission />
      <Benefits />
      <Steps />
      <TeamPreview />
      <Carriers />
      <Reviews />
      <CTA />
      <Contact />
    </div>
  );
}
