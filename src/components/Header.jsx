import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';

export default function Header() {
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Producto', href: '#producto' },
    { label: 'Colección 2026', href: '#coleccion' },
    { label: 'Personaliza', href: '#personaliza' },
    { label: 'Precios', href: '#precios' },
    { label: 'Reseñas', href: '#resenas' },
    { label: 'FAQ', href: '#faq' },
  ];

  const scrollTo = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      ref={headerRef}
      className={`header glass ${compact ? 'header--compact' : ''}`}
    >
      <div className="header-inner">
        <a href="#" className="header-logo" data-hover onClick={(e) => { e.preventDefault(); scrollTo('#hero'); }}>
          <Logo
            className="header-logo-svg"
            style={{ width: 'auto', height: '36px', maxHeight: '36px', display: 'block' }}
          />
        </a>

        <nav className={`header-nav ${menuOpen ? 'header-nav--open' : ''}`}>
          {links.map(l => (
            <a key={l.href} href={l.href} className="header-link" data-hover onClick={(e) => { e.preventDefault(); scrollTo(l.href); }}>
              {l.label}
            </a>
          ))}
          <a href="#personaliza" className="btn btn-primary header-cta" data-hover onClick={(e) => { e.preventDefault(); scrollTo('#personaliza'); }}>
            Comprar set
          </a>
        </nav>

        <button
          className="header-burger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          data-hover
        >
          <span className={`burger-line ${menuOpen ? 'open' : ''}`} />
          <span className={`burger-line ${menuOpen ? 'open' : ''}`} />
          <span className={`burger-line ${menuOpen ? 'open' : ''}`} />
        </button>
      </div>

      {/* Ribbon bottom line */}
      <div className={`header-ribbon ${compact ? 'header-ribbon--show' : ''}`} />

      <style>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: var(--z-header);
          height: var(--header-height);
          transition: all 0.5s var(--ease-out-expo);
          border-bottom: 1px solid rgba(0,0,0,0.06);
          background: rgba(255, 255, 255, 0.96);
          backdrop-filter: blur(20px) saturate(1.4);
        }
        .header--compact {
          height: var(--header-compact);
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(30px) saturate(1.6);
          border-bottom: 1px solid rgba(0,0,0,0.08);
        }
        .header-inner {
          max-width: var(--max-width);
          margin: 0 auto;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 var(--space-xl);
        }
        .header-logo {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.2rem;
          letter-spacing: 0.06em;
          color: var(--text-primary);
        }
        .header-brand {
          background: linear-gradient(90deg, var(--green), var(--green-light));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .header-nav {
          display: flex;
          align-items: center;
          gap: var(--space-lg);
        }
        .header-link {
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: color 0.3s;
          position: relative;
        }
        .header-link:hover {
          color: var(--green);
        }
        .header-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--ribbon-gradient);
          transition: width 0.4s var(--ease-out-expo);
          border-radius: 2px;
        }
        .header-link:hover::after {
          width: 100%;
        }
        .header-link--light {
          color: rgba(255, 255, 255, 0.9);
        }
        .header-link--light:hover {
          color: #ffffff;
        }
        .header-cta {
          padding: 10px 24px;
          font-size: 0.85rem;
        }
        .header-ribbon {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--ribbon-gradient);
          background-size: 200% 100%;
          animation: gradientShift 4s ease infinite;
          opacity: 0;
          transition: opacity 0.5s;
        }
        .header-ribbon--show {
          opacity: 1;
        }
        .header-burger {
          display: none;
          flex-direction: column;
          gap: 5px;
          padding: 8px;
          cursor: pointer;
        }
        .burger-line {
          display: block;
          width: 22px;
          height: 2px;
          background: var(--text-primary);
          border-radius: 2px;
          transition: all 0.3s;
        }
        .header:not(.header--compact) .burger-line {
          background: var(--text-primary);
        }
        .burger-line.open:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
        .burger-line.open:nth-child(2) { opacity: 0; }
        .burger-line.open:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }

        @media (max-width: 900px) {
          .header-burger { display: flex; }
          .header-nav {
            position: fixed;
            top: 0;
            right: 0;
            bottom: 0;
            width: min(320px, 85vw);
            flex-direction: column;
            align-items: flex-start;
            justify-content: center;
            gap: var(--space-xl);
            padding: var(--space-3xl);
            background: rgba(255, 255, 255, 0.97);
            backdrop-filter: blur(40px);
            transform: translateX(100%);
            transition: transform 0.5s var(--ease-out-expo);
          }
          .header-nav--open {
            transform: translateX(0);
          }
          .header-link { font-size: 1.1rem; }
          .header-link--light { color: var(--text-secondary); } /* Reset light color inside mobile menu */
        }
      `}</style>
    </header>
  );
}
