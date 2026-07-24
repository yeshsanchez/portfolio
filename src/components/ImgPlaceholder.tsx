interface Props {
  label: string;
  src?: string;
  alt?: string;
  onLight?: boolean;
}

/**
 * Renders a real project image when `src` is provided, otherwise falls back to
 * an elegant dashed placeholder. Keeps the `.img-ph` wrapper either way so the
 * scroll parallax in <Work> keeps targeting the same element.
 */
export default function ImgPlaceholder({ label, src, alt, onLight = false }: Props) {
  const cls = `img-ph${src ? " img-ph--filled" : ""}${onLight ? " on-light" : ""}`;

  if (src) {
    return (
      <div className={cls}>
        <img className="img-ph__img" src={src} alt={alt ?? label} loading="lazy" />
      </div>
    );
  }

  return (
    <div className={cls} aria-hidden="true">
      <span className="img-ph__label label">{label}</span>
    </div>
  );
}
