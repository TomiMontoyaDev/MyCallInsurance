import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { FaPhoneAlt, FaArrowRight } from "react-icons/fa";
import { useApp } from "../App.jsx";
import { CONTACT } from "../config.js";
import { MOTION, useReveals } from "../motion.js";
import { Magnetic, Split, Tilt, Words } from "../components/ui.jsx";
import { AGENTS, Steps, CTA, Contact } from "../components/Sections.jsx";
import { Modal } from "../components/Overlays.jsx";

function PageHero({ title, img, pos = "50% 30%" }) {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.from(".ch", { yPercent: 120, rotate: 8, stagger: 0.025, duration: 1, delay: 0.15, ease: "power4.out" });
      gsap.from("img", { scale: 1.3, duration: 1.8, ease: "expo.out" });
      gsap.to(".ph-img", { yPercent: 25, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
    });
  }, { scope: ref });
  return (
    <header className="page-hero" ref={ref}>
      <div className="ph-img"><img src={img} alt="" style={{ objectPosition: pos }} /></div>
      <Split as="h1" text={title} />
    </header>
  );
}

const paths = [
  "M12 2l3 6 6 1-4.5 4.5 1 6.5-5.5-3-5.5 3 1-6.5L3 9l6-1z",
  "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0",
  "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z",
  "M12 21S3 15 3 8.5A4.5 4.5 0 0112 6a4.5 4.5 0 019 2.5C21 15 12 21 12 21z",
];

export function Value() {
  const { t } = useApp();
  const ref = useRef(null);
  useReveals(ref);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.utils.toArray(".feature", ref.current).forEach((el) =>
        gsap.fromTo(el.querySelector("path"), { strokeDasharray: 100, strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut", scrollTrigger: { trigger: el, start: "top 80%", once: true } })
      );
    });
  }, { scope: ref });
  return (
    <div ref={ref}>
      <PageHero title={t.value.hero} img="/img/trio.webp" />
      <section className="why wrap">
        <Split text={t.value.title} data-reveal="chars" />
        <Words text={t.value.text} className="big" />
      </section>
      <section className="features">
        <div className="wrap feature-grid">
          {t.value.items.map((f, i) => (
            <div key={f.title} data-reveal="up" data-delay={(i % 2) * 0.12}>
              <Tilt className="feature">
                <svg viewBox="0 0 24 24"><path pathLength="100" d={paths[i]} /></svg>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Tilt>
            </div>
          ))}
        </div>
      </section>
      <Steps />
      <CTA />
      <Contact />
    </div>
  );
}

export function Agents() {
  const { t } = useApp();
  const [active, setActive] = useState(null);
  const ref = useRef(null);
  useReveals(ref);
  return (
    <div ref={ref}>
      <PageHero title={t.team.agentsTitle} img="/img/hug.webp" pos="50% 35%" />
      <section className="agents wrap">
        {AGENTS.map((a, i) => (
          <article className={`agent ${i % 2 ? "flip" : ""}`} key={a.id}>
            <div className="agent-photo" data-reveal="clip"><img src={a.img} alt={a.name} /></div>
            <div className="agent-text">
              <span className="num">0{i + 1}</span>
              <Split text={a.name} data-reveal="chars" />
              <p className="role" data-reveal="up">{t.agents[a.id].role}</p>
              <p data-reveal="up" data-delay="0.1">{t.agents[a.id].short}</p>
              <div className="row" data-reveal="up" data-delay="0.2">
                <Magnetic as="button" onClick={() => setActive(a)}>{t.team.more} <FaArrowRight /></Magnetic>
                <Magnetic href={CONTACT.tel} className="ghost-dark"><FaPhoneAlt /> {t.team.talk}</Magnetic>
              </div>
            </div>
          </article>
        ))}
      </section>
      <Modal open={!!active} onClose={() => setActive(null)} className="bio">
        {active && (
          <>
            <img src={active.img} alt={active.name} />
            <h3>{active.name}</h3>
            <p className="role">{t.agents[active.id].role}</p>
            <p className="full">{t.agents[active.id].full}</p>
          </>
        )}
      </Modal>
      <CTA />
      <Contact />
    </div>
  );
}

const principleImgs = [["social", "50% 40%"], ["empathy", "50% 35%"], ["care", "50% 30%"], ["guide", "50% 50%"], ["hug", "50% 35%"], ["team-hands", "50% 50%"]];

export function Principles() {
  const { t } = useApp();
  const ref = useRef(null);
  useReveals(ref);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const panels = gsap.utils.toArray(".panel", ref.current);
      panels.forEach((p, i) => {
        gsap.from(p.querySelectorAll(".panel-text > *"), { y: 70, autoAlpha: 0, stagger: 0.12, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: p, start: "top 55%", toggleActions: "play none none reverse" } });
        gsap.fromTo(p.querySelector("img"), { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: p, start: "top bottom", end: "top top", scrub: true } });
      });
    });
  }, { scope: ref });
  return (
    <div ref={ref}>
      <PageHero title={t.principles.title} img="/img/team-hands.webp" pos="50% 50%" />
      <div className="panels">
        {t.principles.items.map((p, i) => (
          <section className="panel" key={p.title}>
            <div className="panel-in">
              <img src={`/img/${principleImgs[i][0]}.webp`} style={{ objectPosition: principleImgs[i][1] }} alt="" />
              <div className="panel-text">
                <span>0{i + 1} / 06</span>
                <h2>{p.title}</h2>
                <p>{p.text}</p>
              </div>
            </div>
          </section>
        ))}
      </div>
      <CTA />
      <Contact />
    </div>
  );
}

export function Privacy() {
  const { t } = useApp();
  const ref = useRef(null);
  useReveals(ref);
  return (
    <article className="privacy" ref={ref}>
      <h1>{t.privacy.title}</h1>
      <small>{t.privacy.updated}</small>
      <p>{t.privacy.intro}</p>
      {t.privacy.items.map(([h, p]) => (
        <section key={h} data-reveal="up"><h2>{h}</h2><p>{p}</p></section>
      ))}
    </article>
  );
}
