import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ImgPlaceholder from "./ImgPlaceholder";
import GithubGraph from "./GithubGraph";
import portrait from "../assets/portrait.png";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// CS50x certificate lives in /public — link straight to the PDF
const CERT = `${import.meta.env.BASE_URL}CS50x.pdf`;

// token: [text, style] — "" normal, "em" serif-italic, "b" bold
const TOKENS: [string, "" | "em" | "b"][] = [
  ["Hey,", ""], ["I'm", ""], ["Yeshua.", ""],
  ["A", ""], ["full-stack", "b"], ["mobile", "b"], ["and", "b"], ["web", "b"], ["developer", ""],
  ["based", ""], ["in", ""], ["the", ""], ["Philippines", "em"],
  ["who", ""], ["likes", ""], ["building", ""],
  ["web", ""], ["&", ""], ["mobile", ""], ["apps", ""],
  ["that", ""], ["people", ""], ["can", ""], ["actually", "em"], ["use.", "em"],
  ["I", ""], ["love", ""], ["turning", ""], ["random", ""], ["cool", ""], ["ideas", ""],
  ["into", ""], ["things", ""], ["that", ""], ["people", ""], ["can", ""], ["find", ""], ["interesting.", "em"],
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // text settles to ink — no scroll-driven word-by-word reveal
      gsap.set(".manifesto .word", { color: "#0f1d15" });

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      // light one-shot entrance — no pin, scrub, or parallax
      gsap.from(".manifesto", {
        autoAlpha: 0,
        y: 24,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 68%" },
      });
      gsap.from(".about__aside", {
        autoAlpha: 0,
        y: 24,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".about__aside", start: "top 82%" },
      });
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
            <span className="v">Freelance &amp; part-time</span>
          </div>
          <div className="fact">
            <span className="k label">Certification</span>
            <span className="v">
              <a
                className="fact__link"
                href={CERT}
                target="_blank"
                rel="noopener noreferrer"
              >
                CS50x — Harvard (edX) <span className="arrow">↗</span>
              </a>
            </span>
          </div>
        </div>
      </section>

      <GithubGraph />
    </>
  );
}
