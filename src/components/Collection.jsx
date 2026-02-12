import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const collections = [
  {
    title: 'Clásico Estadio',
    desc: 'Minimal, limpio, elegante. Para quien quiere premium sin ruido.',
    gradient: 'linear-gradient(135deg, #1a2a1a, #0d1a12)',
    accent: '#1B8A4A',
    emoji: '🏟️',
  },
  {
    title: 'Fiesta Tricolor',
    desc: 'Colores vivos + energía. La mesa se vuelve celebración.',
    gradient: 'linear-gradient(135deg, #2a1a10, #1a1510)',
    accent: '#F5C518',
    emoji: '🎉',
  },
  {
    title: 'Noche de Partido',
    desc: 'Oscuro premium + detalles brillantes. Perfecto para sala/bar.',
    gradient: 'linear-gradient(135deg, #0d0d18, #1a1a2a)',
    accent: '#2563EB',
    emoji: '🌙',
  },
  {
    title: 'Personalizado',
    desc: 'Tu nombre, tu número, tu frase. Hecho para tu crew.',
    gradient: 'linear-gradient(135deg, #1a0d0d, #2a1a1a)',
    accent: '#DC2626',
    emoji: '✏️',
  },
];

export default function Collection() {
  const scrollRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.collection-header', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 50, opacity: 0, duration: 1, ease: 'expo.out',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Horizontal scroll with mouse wheel
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onWheel = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        const atStart = el.scrollLeft === 0 && e.deltaY < 0;
        const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 && e.deltaY > 0;
        if (!atStart && !atEnd) {
          e.preventDefault();
          el.scrollLeft += e.deltaY * 1.5;
        }
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  return (
    <section ref={sectionRef} className="section collection" id="coleccion">
      <div className="section-inner">
        <div className="collection-header">
          <h2 className="section-title">Colección 2026</h2>
          <p className="section-subtitle">
            Diseños listos para partidos, reuniones y regalos. Escoge tu estilo.
          </p>
        </div>
      </div>

      <div ref={scrollRef} className="collection-scroll">
        <div className="collection-track">
          {collections.map((c, i) => (
            <div
              key={i}
              className="collection-card"
              style={{ '--card-accent': c.accent }}
            >
              <div className="collection-card-visual" style={{ background: c.gradient }}>
                <div className="collection-card-emoji">{c.emoji}</div>
                {/* Decorative coaster circle */}
                <div className="collection-card-coaster">
                  <div className="collection-card-ring" style={{ borderColor: c.accent }} />
                  <div className="collection-card-inner-ring" />
                </div>
                {/* Shine overlay */}
                <div className="collection-card-shine" />
              </div>
              <div className="collection-card-info">
                <h3 className="collection-card-title">{c.title}</h3>
                <p className="collection-card-desc">{c.desc}</p>
              </div>
              {/* Gradient ribbon border on hover */}
              <div className="collection-card-border" />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .collection {
          background: linear-gradient(180deg, #FFFFFF 0%, #F5F5F7 100%);
          padding-bottom: var(--space-5xl);
        }
        .collection-header {
          text-align: center;
          margin-bottom: var(--space-3xl);
        }
        .collection-header .section-subtitle {
          margin-left: auto;
          margin-right: auto;
        }
        .collection-scroll {
          overflow-x: auto;
          overflow-y: hidden;
          scrollbar-width: none;
          -ms-overflow-style: none;
          padding: var(--space-xl) 0;
        }
        .collection-scroll::-webkit-scrollbar { display: none; }
        .collection-track {
          display: flex;
          gap: var(--space-xl);
          padding: 0 max(var(--space-xl), calc((100vw - var(--max-width)) / 2 + var(--space-xl)));
          width: max-content;
        }
        .collection-card {
          width: 320px;
          flex-shrink: 0;
          border-radius: var(--radius-lg);
          background: var(--bg-card);
          border: 1px solid rgba(255,255,255,0.06);
          overflow: hidden;
          position: relative;
          transition: transform 0.6s var(--ease-out-expo), box-shadow 0.6s;
          perspective: 800px;
        }
        .collection-card:hover {
          transform: translateY(-8px) rotateX(2deg);
          box-shadow: 0 24px 72px rgba(0,0,0,0.5);
        }
        .collection-card-visual {
          height: 220px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .collection-card-emoji {
          font-size: 2.5rem;
          position: absolute;
          top: var(--space-md);
          right: var(--space-md);
          opacity: 0.3;
        }
        .collection-card-coaster {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          background: rgba(255,255,255,0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }
        .collection-card-ring {
          position: absolute;
          inset: 8px;
          border: 2px solid;
          border-radius: 50%;
          opacity: 0.5;
        }
        .collection-card-inner-ring {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: rgba(255,255,255,0.08);
        }
        .collection-card-shine {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.08) 50%, transparent 70%);
          opacity: 0;
          transition: opacity 0.5s;
        }
        .collection-card:hover .collection-card-shine {
          opacity: 1;
        }
        .collection-card-info {
          padding: var(--space-xl);
        }
        .collection-card-title {
          font-size: 1.2rem;
          margin-bottom: var(--space-sm);
          color: var(--white);
        }
        .collection-card-desc {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.6;
        }
        .collection-card-border {
          position: absolute;
          inset: 0;
          border-radius: var(--radius-lg);
          border: 2px solid transparent;
          background: var(--ribbon-gradient) border-box;
          -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0;
          transition: opacity 0.5s;
          pointer-events: none;
        }
        .collection-card:hover .collection-card-border {
          opacity: 1;
        }

        @media (max-width: 768px) {
          .collection-card {
            width: 280px;
          }
        }
      `}</style>
    </section>
  );
}
