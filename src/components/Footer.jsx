import BrandMark from "./BrandMark";
import { NAV_LINKS, OFFICIAL_PAGE_URL } from "../data/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <BrandMark />
        <nav className="footer__nav" aria-label="Rodapé">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a href={OFFICIAL_PAGE_URL} target="_blank" rel="noopener noreferrer">
            Especificações oficiais
          </a>
        </nav>
      </div>

      <div className="footer__bottom">
        <p>
          Projeto conceitual. NVIDIA, GeForce e RTX são marcas registradas da NVIDIA Corporation.
          Especificações conforme nvidia.com.
        </p>
        <p>
          © 2026 · Desenvolvido por <span className="footer__author">Artur Matias</span>
        </p>
      </div>
    </footer>
  );
}
