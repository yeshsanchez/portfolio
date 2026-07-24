import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const USER = "yeshsanchez";
const API = `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`;

// dot grid geometry (SVG user units)
const CELL = 15; // spacing between dot centres
const PAD = 7; // breathing room so the largest edge dots aren't clipped

// per-level radius + fill — size is the primary cue, brightness reinforces it.
// wide, even steps so each level reads distinctly (level 0 = faint speck).
const DOTS: { r: number; o: number }[] = [
  { r: 1.2, o: 0.1 },
  { r: 2.8, o: 0.5 },
  { r: 4.1, o: 0.68 },
  { r: 5.4, o: 0.85 },
  { r: 6.7, o: 1 },
];

type Day = { date: string; count: number; level: number };
type Cell = Day & { row: number; col: number };

// chronological days -> {row = weekday, col = week index}, honouring a
// partial leading week so the columns line up like GitHub's own graph
function layout(days: Day[]): { cells: Cell[]; cols: number } {
  let col = 0;
  const cells = days.map((d, i) => {
    const row = new Date(d.date + "T00:00:00Z").getUTCDay(); // 0 Sun … 6 Sat
    if (i > 0 && row === 0) col++;
    return { ...d, row, col };
  });
  return { cells, cols: col + 1 };
}

const fmt = (n: number) => n.toLocaleString("en-US");

export default function GithubGraph() {
  const root = useRef<HTMLElement>(null);
  const [cells, setCells] = useState<Cell[]>([]);
  const [cols, setCols] = useState(53);
  const [total, setTotal] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch(API)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d: { total: { lastYear: number }; contributions: Day[] }) => {
        if (!alive) return;
        const { cells, cols } = layout(d.contributions);
        setCells(cells);
        setCols(cols);
        setTotal(d.total.lastYear);
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, []);

  // reveal the dots left-to-right once the band scrolls into view
  useGSAP(
    () => {
      if (!cells.length) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const circles = root.current!.querySelectorAll<SVGCircleElement>(".github__grid circle");
      if (reduce) return;
      gsap.from(circles, {
        scale: 0,
        transformOrigin: "center",
        ease: "power2.out",
        duration: 0.5,
        stagger: { each: 0.0025, from: "start" },
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
      ScrollTrigger.refresh();
    },
    { dependencies: [cells], scope: root }
  );

  const w = cols * CELL - (CELL - 2 * PAD);
  const h = 7 * CELL - (CELL - 2 * PAD);

  return (
    <section className="github on-dark" id="github" ref={root} aria-label="GitHub activity">
      <div className="kicker">
        <span className="ttl label">GitHub</span>
        <a
          className="github__handle label"
          href={`https://github.com/${USER}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          @{USER} <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="github__graph">
        {failed ? (
          <p className="github__fallback label">Contribution graph unavailable right now.</p>
        ) : (
          <svg
            className="github__grid"
            viewBox={`0 0 ${w} ${h}`}
            width="100%"
            preserveAspectRatio="xMinYMid meet"
            role="img"
            aria-label={
              total !== null
                ? `${fmt(total)} GitHub contributions in the last year`
                : "GitHub contribution graph"
            }
          >
            {cells.map((c) => {
              const dot = DOTS[c.level] ?? DOTS[0];
              return (
                <circle
                  key={c.date}
                  cx={c.col * CELL + PAD}
                  cy={c.row * CELL + PAD}
                  r={dot.r}
                  fill="var(--bone)"
                  fillOpacity={dot.o}
                >
                  <title>{`${c.count} on ${c.date}`}</title>
                </circle>
              );
            })}
          </svg>
        )}
      </div>

      {total !== null && (
        <p className="github__total label">{fmt(total)} contributions in the last year</p>
      )}
    </section>
  );
}
