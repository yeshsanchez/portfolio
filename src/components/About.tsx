import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ImgPlaceholder from "./ImgPlaceholder";
import GithubGraph from "./GithubGraph";
import portrait from "../assets/portrait.png";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// token: [text, style] — "" normal, "em" serif-italic, "b" bold
const TOKENS: [string, "" | "em" | "b"][] = [
  ["I", ""], ["design", ""], ["and", ""], ["build", ""],
  ["fast,", "em"], ["tactile", "em"], ["products", ""], ["for", ""],
  ["mobile", "b"], ["and", "b"], ["web", "b"], ["—", ""],
  ["from", ""], ["first", ""], ["sketch", ""], ["to", ""], ["shipped", ""], ["app.", ""],
  ["Currently", ""], ["crafting", ""], ["interfaces", ""], ["from", ""], ["the", ""],
  ["Philippines,", "em"], ["obsessed", ""], ["with", ""], ["motion,", ""],
  ["detail,", ""], ["and", ""], ["the", ""], ["feel", ""], ["of", ""], ["a", ""], ["thing.", ""],
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        gsap.set(".manifesto .word", { color: "#0f1d15" });
        return;
      }

      const words = gsap.utils.toArray<HTMLElement>(".manifesto .word");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=140%",
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      });
      tl.to(words, { color: "#0f1d15", ease: "none", stagger: 0.5 }, 0);
      // span the parallax + portrait reveal across the full pin duration
      const dur = tl.duration();
      tl.from(
        ".portrait",
        { clipPath: "inset(0 0 100% 0)", ease: "none", duration: dur * 0.4 },
        0
      );
      tl.to(".about__aside", { yPercent: -14, ease: "none", duration: dur }, 0);
    },
    { scope: root }
  );

  return (
    <>
      <section className="about" ref={root} id="about">
        <div className="kicker">
          <span className="idx label">(01)</span>
          <span className="ttl label">About</span>
        </div>

        <div className="about__grid">
          <p className="manifesto">
            {TOKENS.map(([w, kind], i) => (
              <span key={i}>
                <span
                  className={`word${kind ? ` ${kind === "em" ? "em" : "strong"}` : ""}`}
                >
                  {w}
                </span>{" "}
              </span>
            ))}
          </p>

          <aside className="about__aside">
            <div className="portrait">
              <ImgPlaceholder src={portrait} alt="Yeshua Sanchez" label="PORTRAIT" onLight />
            </div>
            <p className="portrait__cap label">Yeshua Sanchez, 2026</p>
          </aside>
        </div>
      </section>

      {/* facts live in their own band so they never get clipped by the
          full-height pinned About section */}
      <section className="facts-band">
        <div className="facts">
          <div className="fact">
            <span className="k label">Focus</span>
            <span className="v">Mobile · Web · Motion</span>
          </div>
          <div className="fact">
            <span className="k label">Stack</span>
            <span className="v">React · React Native · TypeScript · Node</span>
          </div>
          <div className="fact">
            <span className="k label">Available</span>
            <span className="v">Freelance &amp; full-time</span>
          </div>
        </div>
      </section>

      <GithubGraph />
    </>
  );
}
