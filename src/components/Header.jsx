import { useEffect, useState } from "react";
import BrandMark from "./BrandMark";
import { NAV_LINKS, OFFICIAL_PAGE_URL } from "../data/content";

const SCROLLED_THRESHOLD = 40;

function useHeaderState() {
  const [state, setState] = useState({ scrolled: false, hidden: false });

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollY;
      setState({
        scrolled: currentScrollY > SCROLLED_THRESHOLD,
        hidden: scrollingDown && currentScrollY > window.innerHeight * 0.6,
      });
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return state;
}

export default function Header() {
  const { scrolled, hidden } = useHeaderState();
  const classNames = ["header", scrolled && "is-scrolled", hidden && "is-hidden"]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={classNames}>
      <a href="#top" className="header__brand" aria-label="GeForce RTX 5090, voltar ao topo">
        <BrandMark />
      </a>

      <nav className="header__nav" aria-label="Seções">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} className="header__link">
            {link.label}
          </a>
        ))}
      </nav>

      <a
        href={OFFICIAL_PAGE_URL}
        className="header__cta"
        target="_blank"
        rel="noopener noreferrer"
      >
        Página oficial
      </a>
    </header>
  );
}
