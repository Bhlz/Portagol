import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    q: '¿Se pueden lavar?',
    a: 'Sí. Paño húmedo o enjuague rápido. No necesitas tallar fuerte.',
  },
  {
    q: '¿Se despega la impresión??',
    a: 'No. Va sellada. Aguanta uso normal y derrames.',
  },
  {
    q: '¿Cuánto tarda la personalización?',
    a: 'Depende del volumen; normalmente 24–72h producción + envío.',
  },
  {
    q: '¿Puedo pedir diseño para mi grupo?',
    a: 'Sí. En "Eventos" puedes enviar logo/frase y te lo adaptamos.',
  },
  {
    q: '¿Qué pasa si llega dañado?',
    a: 'Reemplazo sin drama (foto y listo).',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.faq-title', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 50, opacity: 0, duration: 1, ease: 'expo.out',
      });
      document.querySelectorAll('.faq-item').forEach((el, i) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: 'top 90%' },
          y: 30, opacity: 0, duration: 0.7, delay: i * 0.08, ease: 'expo.out',
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section faq" id="faq">
      <div className="section-inner">
        <h2 className="section-title faq-title" style={{ textAlign: 'center' }}>
          Preguntas frecuentes
        </h2>

        <div className="faq-list">
          {faqs.map((faq, i) => (
            <div key={i} className={`faq-item ${openIndex === i ? 'faq-item--open' : ''}`}>
              <button
                className="faq-question"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                data-hover
              >
                <span className="faq-q-text">{faq.q}</span>
                <span className="faq-icon">
                  {openIndex === i
                    ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                  }
                </span>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  >
                    <p className="faq-a-text">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
              {/* Ribbon highlight */}
              <div className={`faq-ribbon ${openIndex === i ? 'faq-ribbon--active' : ''}`} />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .faq {
          background: linear-gradient(180deg, #FFFFFF 0%, #F5F5F7 100%);
        }
        .faq-title {
          margin-bottom: var(--space-3xl);
        }
        .faq-list {
          max-width: 700px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }
        .faq-item {
          background: #FFFFFF;
          border-radius: var(--radius-md);
          border: 1px solid rgba(0,0,0,0.08);
          overflow: hidden;
          position: relative;
          transition: border-color 0.3s;
        }
        .faq-item--open {
          border-color: rgba(0,0,0,0.15);
        }
        .faq-question {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--space-lg) var(--space-xl);
          text-align: left;
          color: var(--text-primary);
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: color 0.3s;
        }
        .faq-question:hover {
          color: #D4AF37;
        }
        .faq-icon {
          font-size: 1.3rem;
          color: var(--text-muted);
          min-width: 24px;
          text-align: center;
          transition: color 0.3s;
        }
        .faq-item--open .faq-icon {
          color: #D4AF37;
        }
        .faq-answer {
          overflow: hidden;
        }
        .faq-a-text {
          padding: 0 var(--space-xl) var(--space-lg);
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.7;
        }
        .faq-ribbon {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 3px;
          background: var(--ribbon-gradient-vertical);
          opacity: 0;
          transition: opacity 0.4s;
          border-radius: 0 3px 3px 0;
        }
        .faq-ribbon--active {
          opacity: 1;
        }
      `}</style>
    </section>
  );
}
