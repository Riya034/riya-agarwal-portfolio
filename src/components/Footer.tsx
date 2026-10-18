import { site } from "../data/content";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const year = CURRENT_YEAR;
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {year} {site.name}. Crafted with React, TypeScript & Three.js.</p>
        <a href="#top" className="footer__top">Back to top</a>
      </div>
    </footer>
  );
}
