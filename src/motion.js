import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true });

export const MOTION = "(prefers-reduced-motion: no-preference)";

/* Animaciones declarativas: data-reveal="up | chars | clip | words" y data-parallax="0.2" */
export function useReveals(scope) {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const q = gsap.utils.selector(scope);
      const on = (el, start = "top 85%") => ({ trigger: el, start, once: true });
      q('[data-reveal="up"]').forEach((el) =>
        gsap.from(el, { y: 60, autoAlpha: 0, duration: 1, delay: +el.dataset.delay || 0, ease: "power3.out", clearProps: "transform", scrollTrigger: on(el, "top 92%") })
      );
      q('[data-reveal="chars"]').forEach((el) =>
        gsap.from(el.querySelectorAll(".ch"), { yPercent: 115, rotate: 8, duration: 0.9, stagger: 0.018, ease: "power4.out", scrollTrigger: on(el, "top 90%") })
      );
      q('[data-reveal="clip"]').forEach((el) => {
        const tl = gsap.timeline({ scrollTrigger: on(el, "top 80%") });
        tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.3, ease: "expo.inOut" });
        const img = el.querySelector("img");
        if (img) tl.from(img, { scale: 1.4, duration: 1.6, ease: "power3.out", clearProps: "scale,transform" }, 0.15);
      });
      q('[data-reveal="words"]').forEach((el) =>
        gsap.fromTo(el.querySelectorAll(".wd"), { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } })
      );
      q("[data-parallax]").forEach((el) => {
        const d = +el.dataset.parallax * 100;
        gsap.fromTo(el, { yPercent: -d }, { yPercent: d, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
  }, { scope });
}
