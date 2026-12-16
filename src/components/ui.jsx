import { useRef } from "react";
import gsap from "gsap";

/* Divide un título en letras para animarlas (el texto completo queda accesible). */
export function Split({ text, as: Tag = "h2", className = "", ...props }) {
  return (
    <Tag className={`split ${className}`} aria-label={text} {...props}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="wm">
            {[...w].map((c, j) => <span className="ch" key={j}>{c}</span>)}
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}

export const Words = ({ text, className }) => (
  <p className={className} data-reveal="words">
    {text.split(" ").map((w, i) => <span className="wd" key={i}>{w} </span>)}
  </p>
);

/* Botón/enlace que se "imanta" al cursor */
export function Magnetic({ as: Tag = "a", className = "", children, ...props }) {
  const ref = useRef(null);
  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    gsap.to(ref.current, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.4, duration: 0.4 });
  };
  const leave = () => gsap.to(ref.current, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1,0.35)" });
  return (
    <Tag ref={ref} className={`btn ${className}`} onPointerMove={move} onPointerLeave={leave} {...props}>
      <span>{children}</span>
    </Tag>
  );
}

/* Tarjeta con inclinación 3D y luz que sigue al mouse */
export function Tilt({ className = "", children, max = 7 }) {
  const ref = useRef(null);
  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--rx", `${(0.5 - y) * max}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * max}deg`);
  };
  const leave = () => {
    ref.current.style.setProperty("--rx", "0deg");
    ref.current.style.setProperty("--ry", "0deg");
  };
  return <div ref={ref} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave}>{children}</div>;
}
