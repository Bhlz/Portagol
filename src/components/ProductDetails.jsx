import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Coaster3D from './Coaster3D';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: 'Agarre que no se mueve',
    text: 'Base antideslizante para que el vaso se quede donde debe, incluso en el gol del minuto 90.',
    icon: '🔒',
    color: '#1B8A4A',
  },
  {
    title: 'Impermeable de verdad',
    text: 'Sellado para sudor del vaso, agua, refresco, lo que sea. Limpias en 3 segundos.',
    icon: '💧',
    color: '#2563EB',
  },
  {
    title: 'Resistente a calor y uso rudo',
    text: 'Café, té, bebidas calientes: el material aguanta sin deformarse.',
    icon: '🔥',
    color: '#DC2626',
  },
  {
    title: 'Acabado premium (se nota al toque)',
    text: 'Textura y brillo tipo barniz suave. Se ve caro. Se siente caro.',
    icon: '✨',
    color: '#F5C518',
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
          {/* Sticky 3D */}
          <div className="pd-sticky">
            <div className="pd-3d-container">
              <Coaster3D height="400px" />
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
        .pd-3d-container {
          background: radial-gradient(circle, rgba(27, 138, 74, 0.06) 0%, transparent 70%);
          border-radius: var(--radius-xl);
          border: 1px solid rgba(255,255,255,0.04);
          overflow: hidden;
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
          }
          .pd-3d-container {
            max-width: 350px;
            margin: 0 auto;
          }
        }
      `}</style>
    </section>
  );
}
