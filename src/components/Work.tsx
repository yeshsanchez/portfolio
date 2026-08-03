import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects, type Project } from "../data/projects";
import ImgPlaceholder from "./ImgPlaceholder";
import DemoLightbox from "./DemoLightbox";

const demoSrc = (p: Project) => `${import.meta.env.BASE_URL}demos/${p.demo}`;

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const curRef = useRef<HTMLSpanElement>(null);
  const [stacked, setStacked] = useState(false);
  const [demo, setDemo] = useState<Project | null>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const coarse = window.matchMedia("(hover: none)").matches;
      const narrow = window.matchMedia("(max-width: 767px)").matches;

      const panels = gsap.utils.toArray<HTMLElement>(".panel");
      const bitsOf = (p: HTMLElement) =>
        p.querySelectorAll(
          ".panel__idx, .panel__title, .panel__role, .panel__desc, .panel__tags, .panel__actions"
        );

      // ---- stacked (touch / mobile): reveal each panel on vertical enter ----
      if (reduce || coarse || narrow) {
        setStacked(true);
        if (reduce) return;
        panels.forEach((p) => {
          gsap.from(bitsOf(p), {
            y: 30,
            autoAlpha: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.06,
            scrollTrigger: { trigger: p, start: "top 82%" },
          });
          gsap.from(p.querySelector(".panel__media"), {
            clipPath: "inset(0 0 100% 0)",
            duration: 0.9,
            ease: "expo.out",
            scrollTrigger: { trigger: p, start: "top 78%" },
          });
        });
        gsap.from(".endcap > *", {
          y: 24,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: { trigger: ".endcap", start: "top 85%" },
        });
        return;
      }
      setStacked(false);

      const el = track.current!;
      const total = projects.length;

      const st = gsap.to(el, {
        x: () => -(el.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => "+=" + (el.scrollWidth - window.innerWidth),
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const i = Math.min(total, Math.floor(self.progress * total) + 1);
            if (curRef.current) curRef.current.textContent = String(i).padStart(2, "0");
          },
        },
      });

      // per-panel content + media reveal as each panel slides toward centre.
      // Scrub-driven (tied to the panel's horizontal position) so the state is
      // deterministic at any scroll offset — content can never get stuck hidden.
      panels.forEach((p) => {
        gsap.from(bitsOf(p), {
          y: 44,
          autoAlpha: 0,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: {
            containerAnimation: st,
            trigger: p,
            start: "left 85%",
            end: "left 45%",
            scrub: true,
          },
        });
        gsap.from(p.querySelector(".panel__media"), {
          clipPath: "inset(0 0 100% 0)",
          ease: "none",
          scrollTrigger: {
            containerAnimation: st,
            trigger: p,
            start: "left 92%",
            end: "left 52%",
            scrub: true,
          },
        });
      });

      gsap.from(".endcap > *", {
        y: 40,
        autoAlpha: 0,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          containerAnimation: st,
          trigger: ".endcap",
          start: "left 85%",
          end: "left 45%",
          scrub: true,
        },
      });
    },
    { scope: root, dependencies: [] }
  );

  return (
    <section className={`work on-dark${stacked ? " work--stacked" : ""}`} ref={root} id="work">
      <div className="work__head">
        <span className="idx label">(02) Selected Work</span>
        <span className="counter label">
          <span className="cur" ref={curRef}>
            01
          </span>
          <span className="tot"> — 0{projects.length}</span>
        </span>
      </div>

      <div className="work__viewport">
        <div className="work__track will-x" ref={track}>
          {projects.map((p) => (
            <article className="panel" key={p.index} data-cursor="view">
              <div className="panel__text">
                <span className="panel__idx">{p.index}</span>
                <h2 className={`panel__title${p.name.length > 8 ? " panel__title--long" : ""}`}>
                  {p.name}
                </h2>
                <span className="panel__role label">{p.role}</span>
                <p className="panel__desc">{p.description}</p>
                <div className="panel__tags">
                  {p.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="panel__actions">
                  <a
                    className="panel__link label"
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Project <span className="arrow">↗</span>
                  </a>
                  {(p.demo || p.demoLabel) && (
                    <button
                      className="panel__demo label"
                      onClick={() => setDemo(p)}
                    >
                      <span className="panel__demo-ico" aria-hidden="true">▶</span>
                      Watch preview demo
                    </button>
                  )}
                </div>
              </div>

              <div className="panel__media">
                <a
                  className="panel__media-link"
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${p.name} in a new tab`}
                >
                  <ImgPlaceholder
                    src={p.image}
                    alt={`${p.name} — ${p.role}`}
                    label={p.imageLabel}
                  />
                </a>
              </div>
            </article>
          ))}

          <div className="endcap">
            <h2>That's the work.</h2>
            <a className="label" href="#contact">
              ↓ Get in touch
            </a>
          </div>
        </div>
      </div>

      {demo && (
        <DemoLightbox
          src={demo.demo ? demoSrc(demo) : undefined}
          placeholderLabel={demo.demoLabel}
          title={demo.name}
          onClose={() => setDemo(null)}
        />
      )}
    </section>
  );
}
