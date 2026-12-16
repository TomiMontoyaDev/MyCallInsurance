import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { FaArrowRight, FaHeartbeat, FaUsers, FaTooth, FaShieldAlt, FaStar, FaPhoneAlt, FaWhatsapp, FaSms, FaMapMarkerAlt, FaHandHoldingHeart, FaEye, FaHandshake } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { useApp } from "../App.jsx";
import { CONTACT, sms, wa } from "../config.js";
import { MOTION } from "../motion.js";
import { Magnetic, Split, Tilt } from "./ui.jsx";
import { Socials } from "./Chrome.jsx";

const serviceArt = [
  [<FaHeartbeat />, "/img/care.webp"],
  [<FaUsers />, "/img/trio.webp"],
  [<FaTooth />, "/img/guide.webp"],
  [<FaShieldAlt />, "/img/hug.webp"],
];

/* Servicios: en escritorio el scroll vertical mueve las tarjetas en horizontal */
export function Services() {
  const { t, openQuote } = useApp();
  const ref = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(`(min-width: 900px) and (min-height: 600px) and ${MOTION}`, () => {
      const root = ref.current, track = root.querySelector(".h-track");
      root.classList.add("horizontal");
      const dist = () => track.scrollWidth - document.documentElement.clientWidth;
      const move = gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: root, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true } });
      gsap.to(root.querySelector(".h-progress i"), { scaleX: 1, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: () => `+=${dist()}`, scrub: true, invalidateOnRefresh: true } });
      gsap.utils.toArray(".svc-photo img", root).forEach((img) =>
        gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: img.closest(".svc"), containerAnimation: move, start: "left right", end: "right left", scrub: true } })
      );
      return () => root.classList.remove("horizontal");
    });
  }, { scope: ref });

  return (
    <section className="services" id="services" ref={ref}>
      <div className="h-track">
        <header className="h-intro">
          <Split text={t.services.title} data-reveal="chars" />
          <p data-reveal="up">{t.services.sub}</p>
          <FaArrowRight className="nudge" />
        </header>
        {t.services.items.map((s, i) => (
          <article className="svc" key={i}>
            <Tilt className="svc-card" max={6}>
              <div className="svc-photo"><img src={serviceArt[i][1]} alt="" /></div>
              <div className="svc-body">
                <span className="num">0{i + 1}</span>
                <span className="svc-icon">{serviceArt[i][0]}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <Magnetic as="button" onClick={() => openQuote(s.title)}>{t.services.quote} <FaArrowRight /></Magnetic>
              </div>
            </Tilt>
          </article>
        ))}
      </div>
      <div className="h-progress"><i /></div>
    </section>
  );
}

const benefitIcons = [<FaHandHoldingHeart />, <FaEye />, <FaHandshake />];

/* Beneficios: tarjetas que se apilan al bajar */
export function Benefits() {
  const { t } = useApp();
  const ref = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const cards = gsap.utils.toArray(".stack-card", ref.current);
      cards.slice(0, -1).forEach((card, i) =>
        gsap.to(card.firstElementChild, { scale: 0.9 + i * 0.03, filter: "brightness(0.85)", ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 25%", scrub: true } })
      );
    });
  }, { scope: ref });
  return (
    <section className="benefits" ref={ref}>
      <Split text={t.benefits.title} data-reveal="chars" />
      <div className="stack">
        {t.benefits.items.map((b, i) => (
          <div className="stack-card" key={i} style={{ "--i": i }}>
            <div className={`stack-in s${i}`}>
              <span className="stack-icon">{benefitIcons[i]}</span>
              <div><h3>{b.title}</h3><p>{b.text}</p></div>
              <span className="stack-num">0{i + 1}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* Proceso: una línea se dibuja mientras avanzas */
export function Steps() {
  const { t } = useApp();
  const ref = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.from(ref.current.querySelector(".line i"), { scaleY: 0, ease: "none", scrollTrigger: { trigger: ref.current.querySelector(".timeline"), start: "top 65%", end: "bottom 65%", scrub: true } });
      gsap.utils.toArray(".step", ref.current).forEach((el, i) => {
        gsap.from(el.querySelector(".step-card"), { x: i % 2 ? -70 : 70, autoAlpha: 0, rotate: i % 2 ? -3 : 3, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
        gsap.from(el.querySelector(".dot"), { scale: 0, duration: 0.6, ease: "back.out(3)", scrollTrigger: { trigger: el, start: "top 70%", toggleActions: "play none none reverse" } });
      });
    });
  }, { scope: ref });
  return (
    <section className="steps" ref={ref}>
      <Split text={t.steps.title} data-reveal="chars" />
      <p className="sub" data-reveal="up">{t.steps.sub}</p>
      <div className="timeline">
        <div className="line"><i /></div>
        {t.steps.items.map((s, i) => (
          <div className="step" key={i}>
            <span className="dot">{i + 1}</span>
            <div className="step-card"><h3>{s.title}</h3><p>{s.text}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export const AGENTS = [
  { id: "mary", name: "Mary Bornachera", img: "/img/mary.webp" },
  { id: "carlos", name: "Carlos Montoya", img: "/img/carlos.webp" },
  { id: "lina", name: "Lina Montoya Carrillo", img: "/img/lina.webp" },
];

export function TeamPreview() {
  const { t } = useApp();
  const ref = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(`(min-width: 900px) and ${MOTION}`, () => {
      gsap.from(ref.current.querySelectorAll(".fan-slot"), { xPercent: (i) => (1 - i) * 95, y: 80, scale: 0.85, ease: "none", scrollTrigger: { trigger: ref.current.querySelector(".fan"), start: "top 95%", end: "center 55%", scrub: 0.6 } });
    });
  }, { scope: ref });
  return (
    <section className="team-preview" ref={ref}>
      <Split text={t.team.title} data-reveal="chars" />
      <div className="fan">
        {AGENTS.map((a) => (
          <div className="fan-slot" key={a.id}>
            <Link to="/agents" className="fan-card">
              <img src={a.img} alt={a.name} />
              <span><b>{a.name}</b>{t.agents[a.id].role}</span>
            </Link>
          </div>
        ))}
      </div>
      <Link to="/agents" className="btn light"><span>{t.team.button} <FaArrowRight /></span></Link>
    </section>
  );
}

const carriers = ["ambetter", "flblue", "healthfirst", "uhc", "oscar", "cigna", "humana", "aetna", "bcbs", "wellcare", "caritas", "devoted"];

export function Carriers() {
  const { t } = useApp();
  return (
    <section className="carriers">
      <h2 data-reveal="up">{t.carriers}</h2>
      {[carriers.slice(0, 6), carriers.slice(6)].map((row, r) => (
        <div className={`logo-row ${r ? "rev" : ""}`} key={r}>
          <div>
            {[...row, ...row, ...row, ...row].map((c, i) => (
              <span key={i}><img src={`/img/carriers/${c}.webp`} alt={i < 6 ? c : ""} /></span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export function Reviews() {
  const { t } = useApp();
  const track = useRef(null);
  const drag = useRef(null);
  const [active, setActive] = useState(0);
  const step = () => track.current.children[0].offsetWidth + 24;
  const goTo = (i) => track.current.scrollTo({ left: i * step(), behavior: "smooth" });
  const down = (e) => {
    if (e.pointerType !== "mouse") return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft };
    track.current.setPointerCapture(e.pointerId);
    track.current.classList.add("dragging");
  };
  const move = (e) => {
    if (drag.current) track.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };
  const up = () => { drag.current = null; track.current.classList.remove("dragging"); };

  return (
    <section className="reviews">
      <Split text={t.reviews.title} data-reveal="chars" />
      <p className="sub">{t.reviews.drag}</p>
      <div className="rv-track" ref={track} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / step()))}>
        {t.reviews.items.map((r, i) => (
          <figure className="rv" key={r.name}>
            <div className="stars">{[0, 1, 2, 3, 4].map((s) => <FaStar key={s} />)}</div>
            <blockquote>“{r.text}”</blockquote>
            <figcaption><i>{r.name[0]}</i>{r.name}</figcaption>
          </figure>
        ))}
      </div>
      <div className="dots">
        {t.reviews.items.map((r, i) => <button key={r.name} className={i === active ? "on" : ""} onClick={() => goTo(i)} aria-label={r.name} />)}
      </div>
      <Magnetic href={CONTACT.reviews} target="_blank" rel="noreferrer" className="ghost">{t.reviews.button} <FaArrowRight /></Magnetic>
    </section>
  );
}

export function CTA() {
  const { t } = useApp();
  const ref = useRef(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.fromTo(ref.current.querySelector(".cta-box"), { clipPath: "inset(12% 18% 12% 18% round 60px)" }, { clipPath: "inset(0% 0% 0% 0% round 36px)", ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "center 55%", scrub: true } });
    });
  }, { scope: ref });
  return (
    <section className="cta" ref={ref}>
      <div className="cta-box">
        <div className="rings"><i /><i /><i /></div>
        <Split text={t.cta.title} data-reveal="chars" />
        <Magnetic href={CONTACT.tel} className="light big-btn"><FaPhoneAlt className="ring-icon" /> {t.cta.button}</Magnetic>
        <p>{CONTACT.phone}</p>
      </div>
    </section>
  );
}

export function Contact() {
  const { t } = useApp();
  const c = t.contact;
  const [status, setStatus] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const via = e.nativeEvent.submitter?.value;
    const d = Object.fromEntries(new FormData(form));
    const body = `${d.first} ${d.last}\n${c.mail}: ${d.email}\n${c.tel}: ${d.phone}\n${c.topic}: ${d.topic}\n\n${d.message}`;
    if (CONTACT.formEndpoint) {
      try {
        const r = await fetch(CONTACT.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
        if (!r.ok) throw new Error();
        form.reset(); setStatus(c.sent);
      } catch { setStatus(c.error); }
      return;
    }
    if (via === "mail") location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(d.topic)}&body=${encodeURIComponent(body)}`;
    else window.open(wa(body), "_blank", "noopener");
    setStatus(c.opened);
  };

  const field = (name, label, type = "text") => (
    <label className="field">
      <input name={name} type={type} placeholder=" " required />
      <span>{label} *</span>
    </label>
  );

  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <Split text={c.title} data-reveal="chars" />
          <p className="sub" data-reveal="up">{c.sub}</p>
          <ul>
            {[
              [<FaPhoneAlt />, c.phone, CONTACT.phone, CONTACT.tel],
              [<FaWhatsapp />, "WhatsApp", CONTACT.textDisplay, wa(t.dock.waText)],
              [<FaSms />, "SMS", CONTACT.textDisplay, sms(t.dock.waText)],
              [<FaMapMarkerAlt />, c.office, CONTACT.address, CONTACT.maps],
              [<MdEmail />, c.email, CONTACT.email, `mailto:${CONTACT.email}`],
            ].map(([icon, label, value, href], i) => (
              <li key={label} data-reveal="up" data-delay={i * 0.08}>
                <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"><i>{icon}</i><span><small>{label}</small>{value}</span></a>
              </li>
            ))}
          </ul>
          <Socials />
          <div className="contact-photo" data-reveal="clip"><img src="/img/care.webp" alt="" /></div>
        </div>
        <form onSubmit={submit}>
          <p>{c.form}</p>
          <div className="two">{field("first", c.first)}{field("last", c.last)}</div>
          {field("email", c.mail, "email")}
          {field("phone", c.tel, "tel")}
          <label className="field">
            <select name="topic">{t.services.items.map((s) => <option key={s.title}>{s.title}</option>)}</select>
            <span className="up">{c.topic}</span>
          </label>
          <label className="field">
            <textarea name="message" rows="4" placeholder=" " required />
            <span>{c.message} *</span>
          </label>
          <div className="row">
            {CONTACT.formEndpoint
              ? <button className="btn" type="submit"><span>{c.send}</span></button>
              : <>
                  <button className="btn wa" type="submit" value="wa"><span><FaWhatsapp /> {c.sendWa}</span></button>
                  <button className="btn ghost-dark" type="submit" value="mail"><span><MdEmail /> {c.sendMail}</span></button>
                </>}
          </div>
          <output>{status}</output>
        </form>
      </div>
    </section>
  );
}
