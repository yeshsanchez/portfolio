import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import HeroShader from "./HeroShader";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const name = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const lines = gsap.utils.toArray<HTMLElement>(".hero__name .line > span");

      // entrance: clip-reveal each line
      if (!reduce) {
        gsap.from(lines, {
          yPercent: 110,
          duration: 1,
          ease: "expo.out",
          stagger: 0.09,
          delay: 0.15,
        });

        // fixed chrome fades in
        gsap.from(".chrome", {
          opacity: 0,
          y: 12,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.12,
          delay: 0.25,
        });

        // scrub the name out as the hero pins
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "+=100%",
              scrub: true,
              pin: true,
              anticipatePin: 1,
            },
          })
          .to(name.current, { letterSpacing: "0.06em", scale: 1.08, ease: "none" }, 0)
          .to(name.current, { filter: "blur(6px)", ease: "none" }, 0.5)
          .to(name.current, { autoAlpha: 0, ease: "none" }, 0.6)
          .to(".cue", { autoAlpha: 0, ease: "none", duration: 0.15 }, 0);
      }
    },
    { scope: root }
  );

  return (
    <section className="hero" ref={root} id="top">
      <HeroShader />

      <h1 className="hero__name" ref={name}>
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
