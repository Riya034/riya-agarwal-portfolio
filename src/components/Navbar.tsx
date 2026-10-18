import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, site } from "../data/content";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <a className="nav__brand" href="#top" onClick={(e) => { e.preventDefault(); go("top"); }}>
        RA<span className="nav__dot">.</span>
      </a>

      <nav className="nav__links" aria-label="Primary">
        {navLinks.map((link) => (
          <button key={link.id} type="button" className="nav__link" onClick={() => go(link.id)}>
            {link.label}
          </button>
        ))}
      </nav>

      <div className="nav__actions">
        <a className="btn btn--ghost btn--sm" href={site.resumePath} download>
          Resume
        </a>
        <button type="button" className="nav__toggle" aria-expanded={open} aria-label="Menu" onClick={() => setOpen((v) => !v)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`nav__drawer ${open ? "nav__drawer--open" : ""}`}>
        {navLinks.map((link) => (
          <button key={link.id} type="button" className="nav__drawer-link" onClick={() => go(link.id)}>
            {link.label}
          </button>
        ))}
        <a className="btn btn--primary" href={site.resumePath} download onClick={() => setOpen(false)}>
          Download Resume
        </a>
      </div>
    </header>
  );
}
