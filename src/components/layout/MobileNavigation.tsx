import { useState } from "react";

const links = [
  { label: "Projects", href: "/projects/" },
  { label: "Materials", href: "/materials/" },
  { label: "For Architects", href: "/architects/" },
  { label: "About", href: "/about/" },
];

export default function MobileNavigation() {
  const [open, setOpen] = useState(false);
  return (
    <div className="mobile-nav">
      <button className="mobile-nav__toggle" type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <div id="mobile-menu" className={"mobile-nav__panel " + (open ? "is-open" : "")} hidden={!open}>
        <nav aria-label="Mobile navigation">
          {links.map((link, index) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              <span className="mobile-nav__number">0{index + 1}</span><span>{link.label}</span><svg className="mobile-nav__arrow" aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M4 16 16 4M6 4h10v10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square"/></svg>
            </a>
          ))}
          <a className="mobile-nav__quote" href="/request-a-quote/" onClick={() => setOpen(false)}>Request a Quote <svg className="mobile-nav__arrow" aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M4 16 16 4M6 4h10v10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square"/></svg></a>
        </nav>
      </div>
      <style>{`
        .mobile-nav{display:none}
        .mobile-nav__toggle{position:relative;z-index:52;display:flex;width:44px;height:44px;flex-direction:column;justify-content:center;align-items:center;gap:6px;border:1px solid rgba(255,255,255,.25);background:transparent;color:white;cursor:pointer}
        .mobile-nav__toggle span{width:17px;height:1px;background:currentColor}.mobile-nav__arrow{width:1rem;height:1rem;flex:none;color:currentColor}.mobile-nav__toggle:focus-visible,.mobile-nav__panel a:focus-visible{outline:2px solid #d5bd8d;outline-offset:5px}
        .mobile-nav__panel{position:fixed;z-index:50;inset:0;display:grid;align-content:center;padding:6rem var(--page-gutter) 3rem;background:var(--color-ink);color:white}
        .mobile-nav__panel[hidden]{display:none}
        .mobile-nav__panel nav{display:grid}
        .mobile-nav__panel nav>a{display:grid;grid-template-columns:2.5rem 1fr auto;align-items:center;padding:1.2rem 0;border-bottom:1px solid rgba(255,255,255,.17);font-family:var(--font-display);font-size:clamp(2rem,8vw,3.5rem)}
        .mobile-nav__number{color:var(--color-stone);font-family:var(--font-body);font-size:.65rem;letter-spacing:.1em}
        .mobile-nav__panel nav>.mobile-nav__quote{margin-top:2rem;padding:1.1rem;background:var(--color-limestone);color:var(--color-ink);font-family:var(--font-body);font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase}
        @media(max-width:760px){.mobile-nav{display:block}}
      `}</style>
    </div>
  );
}