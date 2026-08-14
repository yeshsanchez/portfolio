import { useEffect, useRef, useState } from "react";
import { MeshGradient } from "@paper-design/shaders-react";

/**
 * Animated forest-green mesh-gradient backdrop for the hero.
 *
 * Adapted from a @paper-design/shaders demo — recoloured to the site's palette
 * (deep pine → moss). Motion is switched off (`speed={0}`, which stops the
 * shader's requestAnimationFrame loop entirely) when either:
 *   - the user prefers reduced motion, or
 *   - the hero has scrolled out of view.
 * The library additionally pauses itself whenever the tab is hidden.
 *
 * Perf: `maxPixelCount` caps the canvas at ~720p (vs the library's ~8.3M-px
 * retina default) and `minPixelRatio={1}` stops it forcing 2x on hi-dpi
 * screens — the GPU draws ~6x fewer pixels/frame. A soft gradient has no fine
 * detail, so the grain + vignette hide the downscale completely.
 */
export default function HeroShader() {
  const ref = useRef<HTMLDivElement>(null);
  const [reduce] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [inView, setInView] = useState(true);

  useEffect(() => {
    if (reduce || !ref.current) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <div className="hero__bg" ref={ref} aria-hidden="true">
      <MeshGradient
        className="hero__shader"
        // deep forest greens — kept dark and moody; only a hint of moss drifts through
        colors={["#050b07", "#0a140d", "#0f1d15", "#142a1b", "#1b3823"]}
        speed={reduce || !inView ? 0 : 0.35}
        distortion={0.85}
        swirl={0.12}
        grainOverlay={0.05}
        scale={1.15}
        minPixelRatio={1}
        maxPixelCount={1280 * 720}
      />
      {/* vignette keeps the centre dark so the wordmark stays legible */}
      <div className="hero__veil" />
    </div>
  );
}
