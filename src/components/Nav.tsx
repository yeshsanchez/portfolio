export default function Nav() {
  return (
    <>
      <a className="chrome logo" href="#top" aria-label="Yeshua Sanchez — home">
        YS°
      </a>

      <nav className="chrome nav" aria-label="Primary">
        <a className="label" href="#work">
          Work
        </a>
        <a className="label" href="#about">
          About
        </a>
        <a className="label" href="#contact">
          Contact
        </a>
        <a className="nav__toggle" href="#work" aria-label="Menu">
          <svg width="28" height="26" viewBox="0 0 28 26" fill="none">
            <path d="M0 8H28" stroke="currentColor" strokeWidth="2" />
            <path d="M0 18H28" stroke="currentColor" strokeWidth="2" />
          </svg>
        </a>
      </nav>
    </>
  );
}
