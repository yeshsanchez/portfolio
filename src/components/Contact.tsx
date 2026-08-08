import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EMAIL = "yeshuaaeons@gmail.com";
const RESUME = `${import.meta.env.BASE_URL}YeshuaSanchezResume.pdf`;

const SOCIALS: [string, string][] = [
  ["GitHub", "https://github.com/yeshsanchez"],
];

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [clock, setClock] = useState("");

  // live Manila time
  useEffect(() => {
    const tick = () =>
      setClock(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Manila",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;
      gsap.from(".cta .line > span", {
        yPercent: 110,
        duration: 1,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
      gsap.from([".contact .kicker", ".email", ".socials a", ".footer > *"], {
        y: 26,
        autoAlpha: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 55%" },
      });
    },
    { scope: root }
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable — mailto still works */
    }
  };

  const toTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <section className="contact" ref={root} id="contact">
      <div className="contact__inner">
        <div className="kicker">
          <span className="idx label">(03)</span>
          <span className="ttl label">Contact</span>
        </div>

        <h2 className="cta" data-cursor="view">
          <span className="line">
            <span>Let's build</span>
          </span>
          <span className="line">
            <span>
              something <span className="serif italic">good.</span>
            </span>
          </span>
        </h2>

        <p className="email">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <button className="copy" onClick={copy}>
            {copied ? "Copied ✓" : "Copy"}
          </button>
        </p>

        <nav className="socials" aria-label="Social links">
          <a className="label dl" href={RESUME} download="YeshuaSanchezResume.pdf">
            Résumé <span className="arrow">↓</span>
          </a>
          {SOCIALS.map(([name, href]) => (
            <a className="label" key={name} href={href} target="_blank" rel="noreferrer">
              {name} <span className="arrow">↗</span>
            </a>
          ))}
        </nav>
      </div>

      <footer className="footer contact__inner">
        <span className="label">Yeshua Sanchez © 2026</span>
        <span className="mid label">
          <span>Philippines · GMT+8</span>
          <span aria-hidden="true">·</span>
          <span>{clock}</span>
        </span>
        <button className="top label" onClick={toTop}>
          Back to top <span className="arrow">↑</span>
        </button>
      </footer>
    </section>
  );
}
