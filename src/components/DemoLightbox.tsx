import { useEffect, useRef } from "react";

interface DemoLightboxProps {
  src?: string; // full URL to the video — omit while the demo is still a placeholder
  placeholderLabel?: string; // shown in a dashed frame when no video is ready yet
  title: string; // project name — labels the dialog
  onClose: () => void;
}

/**
 * Fullscreen modal that plays a project's preview demo over a dimmed backdrop.
 * The <video> only mounts while open, so nothing downloads until a user clicks.
 * When a project has no video yet, it shows a dashed placeholder frame instead.
 * Closes on ✕, Esc, or a click on the backdrop; locks page scroll while open.
 */
export default function DemoLightbox({ src, placeholderLabel, title, onClose }: DemoLightboxProps) {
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
        {src ? (
          <video
            className="lightbox__video"
            src={src}
            controls
            autoPlay
            playsInline
            preload="metadata"
          />
        ) : (
          <div className="lightbox__ph" aria-hidden="true">
            <span className="lightbox__ph-label label">
              {placeholderLabel ?? `${title} — demo.mp4`}
            </span>
            <span className="lightbox__ph-sub label">Preview demo coming soon</span>
          </div>
        )}
        <p className="lightbox__cap label">
          {src ? `${title} — preview demo` : `${title} — preview demo coming soon`}
        </p>
      </div>
    </div>
  );
}
