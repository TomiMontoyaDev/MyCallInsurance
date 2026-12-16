import { useEffect, useRef, useState } from "react";
import { FaPhoneAlt, FaWhatsapp, FaTimes, FaSms } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { HiChatBubbleLeftRight } from "react-icons/hi2";
import { lockScroll, useApp } from "../App.jsx";
import { CONTACT, sms, wa } from "../config.js";

export function Modal({ open, onClose, children, className = "" }) {
  const { t } = useApp();
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) { d.showModal(); lockScroll(true); }
    if (!open && d.open) d.close();
    return () => { if (open) lockScroll(false); };
  }, [open]);
  return (
    <dialog ref={ref} className={`modal ${className}`} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} data-lenis-prevent>
      <div className="modal-box">
        <button className="modal-x" onClick={onClose} aria-label={t.team.close}><FaTimes /></button>
        {open && children}
      </div>
    </dialog>
  );
}

const Actions = ({ text }) => {
  const { t } = useApp();
  return (
    <div className="actions">
      <a className="btn" href={CONTACT.tel}><span><FaPhoneAlt /> {CONTACT.phone}</span></a>
      <a className="btn wa" href={wa(text)} target="_blank" rel="noreferrer"><span><FaWhatsapp /> {t.dock.whatsapp}</span></a>
      <a className="btn ghost-dark" href={sms(text)}><span><FaSms /> SMS {CONTACT.textDisplay}</span></a>
      <a className="btn ghost-dark" href={`mailto:${CONTACT.email}`}><span><MdEmail /> {t.dock.mail}</span></a>
    </div>
  );
};

export function QuoteModal({ topic, onClose }) {
  const { t } = useApp();
  return (
    <Modal open={!!topic} onClose={onClose}>
      <h3>{t.quote.title}: {topic}</h3>
      <p>{t.quote.text}</p>
      <Actions text={`${t.quote.waText} ${topic}`} />
      <small>{t.disclaimer}</small>
    </Modal>
  );
}

export function ContactDock() {
  const { t } = useApp();
  const [open, setOpen] = useState(false);
  return (
    <div className={`dock ${open ? "open" : ""}`}>
      <div className="dock-items" inert={!open}>
        <a href={CONTACT.tel} className="d-call"><span>{t.dock.call}</span><i><FaPhoneAlt /></i></a>
        <a href={wa(t.dock.waText)} target="_blank" rel="noreferrer" className="d-wa"><span>{t.dock.whatsapp}</span><i><FaWhatsapp /></i></a>
        <a href={sms(t.dock.waText)} className="d-sms"><span>SMS</span><i><FaSms /></i></a>
        <a href={`mailto:${CONTACT.email}`} className="d-mail"><span>{t.dock.mail}</span><i><MdEmail /></i></a>
      </div>
      <button className="dock-main" onClick={() => setOpen(!open)} aria-label={t.dock.open} aria-expanded={open}>
        {open ? <FaTimes /> : <HiChatBubbleLeftRight />}
      </button>
    </div>
  );
}

/* Pop-up una sola vez por sesión: tras 35 s o al intentar salir */
export function Popup() {
  const { t, ready } = useApp();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!ready) return;
    try { if (sessionStorage.getItem("mci-popup")) return; } catch { /* opcional */ }
    const show = () => {
      if (document.querySelector("dialog[open]") || document.activeElement?.matches("input,textarea,select")) return;
      try { sessionStorage.setItem("mci-popup", "1"); } catch { /* opcional */ }
      setOpen(true);
      cleanup();
    };
    const exit = (e) => e.clientY <= 0 && !e.relatedTarget && scrollY > 600 && show();
    const id = setTimeout(show, 35000);
    const cleanup = () => { clearTimeout(id); document.removeEventListener("mouseout", exit); };
    document.addEventListener("mouseout", exit);
    return cleanup;
  }, [ready]);
  return (
    <Modal open={open} onClose={() => setOpen(false)} className="popup">
      <img src="/img/hug.webp" alt="" />
      <h3>{t.popup.title}</h3>
      <p>{t.popup.text}</p>
      <Actions text={t.dock.waText} />
      <button className="link" onClick={() => setOpen(false)}>{t.popup.later}</button>
    </Modal>
  );
}
