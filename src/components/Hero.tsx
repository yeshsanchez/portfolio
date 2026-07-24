import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import HeroShader from "./HeroShader";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      const lines = gsap.utils.toArray<HTMLElement>(".hero__name .line > span");

      // entrance only — clip-reveal the name, fade in the fixed chrome.
      // (no scroll-scrub / pin: the hero just scrolls away naturally)
      gsap.from(lines, {
        yPercent: 110,
        duration: 1,
        ease: "expo.out",
        stagger: 0.09,
        delay: 0.15,
      });

      gsap.from(".chrome", {
        opacity: 0,
        y: 12,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.12,
        delay: 0.25,
      });
    },
    { scope: root }
  );

  return (
    <section className="hero" ref={root} id="top">
      <HeroShader />

      <h1 className="hero__name">
        <span className="line line--1">
          <span>YESHUA</span>
        </span>
        <span className="line line--2">
          <span>SANCHEZ</span>
        </span>
      </h1>

      <div className="cue" aria-hidden="true">
        <span className="label">Scroll</span>
        <span className="cue__line" />
      </div>
    </section>
  );
}
