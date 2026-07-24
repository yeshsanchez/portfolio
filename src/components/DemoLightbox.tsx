import { useEffect, useRef } from "react";

interface DemoLightboxProps {
  src: string; // full URL to the video
  title: string; // project name — labels the dialog
  onClose: () => void;
}

/**
 * Fullscreen modal that plays a project's preview demo over a dimmed backdrop.
 * The <video> only mounts while open, so nothing downloads until a user clicks.
 * Closes on ✕, Esc, or a click on the backdrop; locks page scroll while open.
 */
export default function DemoLightbox({ src, title, onClose }: DemoLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Esc closes.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    // Lock scroll without a layout shift when the scrollbar disappears.
    const { body } = document;
    const prevOverflow = body.style.overflow;
    const prevPad = body.style.paddingRight;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (gap > 0) body.style.paddingRight = `${gap}px`;

    // Move focus into the dialog for keyboard users.
    closeRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", onKey);
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPad;
    };
  }, [onClose]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — preview demo`}
      onClick={onClose}
    >
      <button
        ref={closeRef}
        className="lightbox__close label"
        onClick={onClose}
        aria-label="Close preview"
      >
        Close <span aria-hidden="true">✕</span>
      </button>

      {/* stop backdrop-close when interacting with the player itself */}
      <div className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
        <video
          className="lightbox__video"
          src={src}
          controls
          autoPlay
          playsInline
          preload="metadata"
        />
        <p className="lightbox__cap label">{title} — preview demo</p>
      </div>
    </div>
  );
}
