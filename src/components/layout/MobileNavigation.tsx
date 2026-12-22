import { useEffect, useRef, useState } from "react";

const links = [
  { label: "Projects", href: "/projects/" },
  { label: "Materials", href: "/materials/" },
  { label: "For Architects", href: "/architects/" },
  { label: "About", href: "/about/" },
];

export default function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusable = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );

    focusable()[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const items = focusable();
      if (!items.length) return;

      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      toggleRef.current?.focus();
    };
  }, [open]);

  return (
    <div className="mobile-nav">
      <button
        ref={toggleRef}
        className="mobile-nav__toggle"
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          {open ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M3 7h18M3 17h18" />}
        </svg>
      </button>

      <div
        ref={panelRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Main navigation"
        className={"mobile-nav__panel " + (open ? "is-open" : "")}
        hidden={!open}
      >
        <nav aria-label="Mobile navigation">
          {links.map((link, index) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              <span className="mobile-nav__number">0{index + 1}</span>
              <span>{link.label}</span>
              <svg className="mobile-nav__arrow" aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path d="M4 16 16 4M6 4h10v10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
              </svg>
            </a>
          ))}
          <a className="mobile-nav__quote" href="/request-a-quote/" onClick={() => setOpen(false)}>
            Request a Quote
            <svg className="mobile-nav__arrow" aria-hidden="true" viewBox="0 0 20 20" fill="none">
              <path d="M4 16 16 4M6 4h10v10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
            </svg>
          </a>
        </nav>
      </div>

      <style>{`
        .mobile-nav{display:none}
        .mobile-nav__toggle{position:relative;z-index:52;display:grid;width:44px;height:44px;place-items:center;border:1px solid rgba(255,255,255,.65);border-radius:999px;background:var(--color-accent);color:var(--color-ink);cursor:pointer;-webkit-appearance:none;appearance:none;touch-action:manipulation}
        .mobile-nav__toggle svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:square}
        .mobile-nav__arrow{width:1rem;height:1rem;flex:none;color:currentColor}
        .mobile-nav__toggle:focus-visible,.mobile-nav__panel a:focus-visible{outline:3px solid #111;outline-offset:3px;box-shadow:0 0 0 6px #ffd400}
        .mobile-nav__panel{position:fixed;z-index:50;inset:0;display:grid;align-content:center;padding:5.5rem var(--page-gutter) calc(5rem + env(safe-area-inset-bottom));background:var(--color-graphite);color:white}
        .mobile-nav__panel[hidden]{display:none}
        .mobile-nav__panel nav{display:grid;max-width:48rem;width:100%;margin-inline:auto}
        .mobile-nav__panel nav>a{display:grid;grid-template-columns:2.5rem 1fr auto;align-items:center;min-height:4.5rem;padding:1rem 0;border-bottom:1px solid rgba(255,255,255,.2);font-family:var(--font-display);font-size:clamp(1.7rem,7vw,3rem);font-weight:800;letter-spacing:-.055em}
        .mobile-nav__number{color:#c8c2b5;font-family:var(--font-body);font-size:.65rem;letter-spacing:.1em}
        .mobile-nav__panel nav>.mobile-nav__quote{margin-top:1.5rem;padding:1.1rem 1.4rem;border:1px solid var(--color-accent);border-radius:999px;background:var(--color-accent);color:var(--color-ink);font-family:var(--font-body);font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase}
        @media(max-width:760px){.mobile-nav{display:block}}
      `}</style>
    </div>
  );
}