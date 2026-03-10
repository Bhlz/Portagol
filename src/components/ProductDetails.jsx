import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: 'Agarre que no se mueve',
    text: 'Base antideslizante para que el vaso se quede donde debe, incluso en el gol del minuto 90.',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
    color: '#111113',
  },
  {
    title: 'Impermeable de verdad',
    text: 'Sellado para sudor del vaso, agua, refresco, lo que sea. Limpias en 3 segundos.',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C6 10 4 14 4 16a8 8 0 0 0 16 0c0-2-2-6-8-14z"/></svg>,
    color: '#111113',
  },
  {
    title: 'Resistente a calor y uso rudo',
    text: 'Café, té, bebidas calientes: el material aguanta sin deformarse.',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>,
    color: '#111113',
  },
  {
    title: 'Acabado premium (se nota al toque)',
    text: 'Textura y brillo tipo barniz suave. Se ve caro. Se siente caro.',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    color: '#D4AF37',
  },
];

export default function ProductDetails() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pd-heading', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 50, opacity: 0, duration: 1, ease: 'expo.out',
      });

      document.querySelectorAll('.pd-feature').forEach((el, i) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
          },
          y: 60,
          opacity: 0,
          duration: 0.9,
          delay: i * 0.1,
          ease: 'expo.out',
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section pd" id="detalles">
      <div className="section-inner">
        <div className="pd-heading">
          <h2 className="section-title">Diseñado para noches de Mundial</h2>
          <p className="section-subtitle">Cada detalle pensado para que tu mesa aguante la fiesta.</p>
        </div>

        <div className="pd-layout">
          {/* Product Images Showcase */}
          <div className="pd-sticky">
            <div className="pd-image-gallery">
              <div className="pd-image-main">
                <img src="/images/portavasos-vista-aerea.jpg" alt="Portagol vista aérea" />
              </div>
              <div className="pd-image-grid">
                <img src="/images/portavasos- vistas- producto.PNG" alt="Portagol vista lateral" />
                <img src="/images/portavasos- vistas- producto.PNG" alt="Portagol detalle" />
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="pd-features">
            {features.map((f, i) => (
              <div key={i} className="pd-feature card" style={{ borderLeft: `3px solid ${f.color}` }}>
                <div className="pd-feature-icon" style={{ background: `${f.color}12`, color: f.color }}>
                  <span>{f.icon}</span>
                </div>
                <div className="pd-feature-num" style={{ color: f.color }}>0{i + 1}</div>
                <h3 className="pd-feature-title">{f.title}</h3>
                <p className="pd-feature-text">{f.text}</p>
                <div className="pd-feature-bar" style={{ background: `linear-gradient(90deg, ${f.color}, transparent)` }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .pd {
          background: #FFFFFF;
        }
        .pd-heading {
          text-align: center;
          margin-bottom: var(--space-4xl);
        }
        .pd-heading .section-subtitle {
          margin-left: auto;
          margin-right: auto;
        }
        .pd-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-3xl);
          align-items: start;
        }
        .pd-sticky {
          position: sticky;
          top: calc(var(--header-height) + var(--space-xl));
        }
        .pd-image-gallery {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }
        .pd-image-main {
          background: #ffffff;
          border-radius: var(--radius-xl);
          overflow: hidden;
        }
        .pd-image-main img {
          width: 100%;
          border-radius: var(--radius-xl);
          object-fit: contain;
          background: #ffffff;
          aspect-ratio: 4/3;
          display: block;
        }
        .pd-image-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-md);
        }
        .pd-image-grid img {
          width: 100%;
          border-radius: var(--radius-lg);
          box-shadow: 0 8px 20px rgba(0,0,0,0.08);
          object-fit: contain;
          background: #F5F5F7;
          aspect-ratio: 1;
        }
        .pd-features {
          display: flex;
          flex-direction: column;
          gap: var(--space-xl);
        }
        .pd-feature {
          position: relative;
          overflow: hidden;
        }
        .pd-feature-icon {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.3rem;
          margin-bottom: var(--space-md);
        }
        .pd-feature-num {
          font-family: var(--font-heading);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          margin-bottom: var(--space-xs);
          opacity: 0.6;
        }
        .pd-feature-title {
          margin-bottom: var(--space-sm);
          color: var(--text-primary);
          font-size: 1.3rem;
        }
        .pd-feature-text {
          font-size: 0.95rem;
          line-height: 1.7;
        }
        .pd-feature-bar {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          opacity: 0;
          transition: opacity 0.5s;
        }
        .pd-feature:hover .pd-feature-bar {
          opacity: 1;
        }

        @media (max-width: 900px) {
          .pd-layout {
            grid-template-columns: 1fr;
          }
          .pd-sticky {
            position: relative;
            top: 0;
            margin-bottom: var(--space-2xl);
          }
        }
      `}</style>
    </section>
  );
}
