export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <svg viewBox="0 0 36 36" width="28" height="28" fill="none">
                <circle cx="18" cy="18" r="16" stroke="var(--green)" strokeWidth="2.5" />
                <path d="M18 6 L22 14 L30 14 L24 20 L26 28 L18 24 L10 28 L12 20 L6 14 L14 14Z" fill="var(--green)" opacity="0.8" />
              </svg>
              <span className="footer-brand-name">PORTAGOL</span>
            </div>
            <p className="footer-tagline">Cada mesa es una cancha. Cada bebida, un gol.</p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4 className="footer-col-title">Producto</h4>
              <a href="#producto" className="footer-link">Detalles</a>
              <a href="#coleccion" className="footer-link">Colección 2026</a>
              <a href="#personaliza" className="footer-link">Personalizar</a>
              <a href="#precios" className="footer-link">Precios</a>
            </div>
            <div className="footer-column">
              <h4 className="footer-col-title">Soporte</h4>
              <a href="#faq" className="footer-link">FAQ</a>
              <a href="#" className="footer-link">Contacto</a>
              <a href="#" className="footer-link">Envíos</a>
              <a href="#" className="footer-link">Devoluciones</a>
            </div>
            <div className="footer-column">
              <h4 className="footer-col-title">Redes</h4>
              <a href="#" className="footer-link">Instagram</a>
              <a href="#" className="footer-link">TikTok</a>
              <a href="#" className="footer-link">Facebook</a>
            </div>
          </div>
        </div>

        <div className="ribbon-bar" style={{ margin: 'var(--space-2xl) 0 var(--space-lg)' }} />

        <div className="footer-bottom">
          <p className="footer-copy">© 2026 PORTAGOL. Todos los derechos reservados.</p>
          <p className="footer-made">Hecho con ⚽ en México</p>
        </div>
      </div>

      <style>{`
        .footer {
          background: #F5F5F7;
          padding: var(--space-4xl) var(--space-xl) var(--space-xl);
          border-top: 1px solid rgba(0,0,0,0.06);
        }
        .footer-inner {
          max-width: var(--max-width);
          margin: 0 auto;
        }
        .footer-top {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: var(--space-3xl);
        }
        .footer-logo {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          margin-bottom: var(--space-md);
        }
        .footer-brand-name {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.1rem;
          letter-spacing: 0.06em;
          background: linear-gradient(90deg, var(--green), var(--green-light));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .footer-tagline {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-style: italic;
        }
        .footer-links {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-xl);
        }
        .footer-col-title {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-muted);
          margin-bottom: var(--space-md);
        }
        .footer-column {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }
        .footer-link {
          font-size: 0.85rem;
          color: var(--text-secondary);
          transition: color 0.3s;
        }
        .footer-link:hover {
          color: var(--green);
        }
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .footer-copy, .footer-made {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        @media (max-width: 768px) {
          .footer-top {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .footer-logo {
            justify-content: center;
          }
          .footer-links {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .footer-bottom {
            flex-direction: column;
            gap: var(--space-sm);
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}
