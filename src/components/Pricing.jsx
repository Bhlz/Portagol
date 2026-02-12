import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const tabs = ['Casa', 'Regalo', 'Eventos'];

const plans = {
  Casa: [
    {
      name: 'Set Casa',
      includes: '4 portavasos · edición 2026',
      ideal: 'Para sala y partidos con amigos',
      price: '$299',
      cta: 'Elegir Set Casa',
      featured: false,
    },
  ],
  Regalo: [
    {
      name: 'Set Regalo',
      badge: 'Más popular',
      includes: '6 portavasos · caja premium · personalización',
      ideal: 'Para quedar bien sin pensar',
      price: '$499',
      cta: 'Elegir Set Regalo',
      featured: true,
    },
  ],
  Eventos: [
    {
      name: 'Set Eventos',
      includes: '8+ portavasos · personalización por equipo · descuento',
      ideal: 'Reuniones grandes / watch parties',
      price: 'Desde $799',
      cta: 'Cotizar Eventos',
      featured: false,
    },
  ],
};

// Combine all plans for display
const allPlans = [
  { ...plans.Casa[0], tab: 'Casa' },
  { ...plans.Regalo[0], tab: 'Regalo' },
  { ...plans.Eventos[0], tab: 'Eventos' },
];

export default function Pricing() {
  const [activeTab, setActiveTab] = useState('Regalo');
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pricing-header', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 50, opacity: 0, duration: 1, ease: 'expo.out',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section pricing" id="precios">
      <div className="section-inner">
        <div className="pricing-header">
          <h2 className="section-title" style={{ textAlign: 'center' }}>
            Sets para cada tipo de afición
          </h2>

          <div className="pricing-toggle">
            {tabs.map(t => (
              <button
                key={t}
                className={`pricing-tab ${activeTab === t ? 'pricing-tab--active' : ''}`}
                onClick={() => setActiveTab(t)}
                data-hover
              >
                {t}
                {activeTab === t && (
                  <motion.div className="pricing-tab-bg" layoutId="pricingTab" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="pricing-cards">
          <AnimatePresence mode="wait">
            {allPlans.map((plan) => (
              <motion.div
                key={plan.name}
                className={`pricing-card card ${plan.featured ? 'pricing-card--featured' : ''} ${activeTab === plan.tab ? 'pricing-card--highlight' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                {plan.badge && (
                  <div className="pricing-badge">{plan.badge}</div>
                )}
                <h3 className="pricing-plan-name">{plan.name}</h3>
                <div className="pricing-price">{plan.price}</div>
                <p className="pricing-includes">{plan.includes}</p>
                <p className="pricing-ideal">
                  <span className="pricing-ideal-label">Ideal:</span> {plan.ideal}
                </p>
                <button className="btn btn-primary pricing-cta" data-hover>
                  {plan.cta}
                </button>
                {/* Animated gradient border */}
                <div className="pricing-glow" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <style>{`
        .pricing {
          background: linear-gradient(180deg, #FFFFFF 0%, #F5F5F7 50%, #FFFFFF 100%);
        }
        .pricing-header {
          text-align: center;
          margin-bottom: var(--space-3xl);
        }
        .pricing-toggle {
          display: inline-flex;
          background: var(--carbon-700);
          border-radius: var(--radius-full);
          padding: 4px;
          margin-top: var(--space-xl);
          border: 1px solid rgba(255,255,255,0.06);
        }
        .pricing-tab {
          position: relative;
          padding: 10px 24px;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-muted);
          border-radius: var(--radius-full);
          transition: color 0.3s;
          z-index: 1;
        }
        .pricing-tab--active {
          color: var(--white);
        }
        .pricing-tab-bg {
          position: absolute;
          inset: 0;
          background: var(--green);
          border-radius: var(--radius-full);
          z-index: -1;
        }
        .pricing-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-xl);
          max-width: 960px;
          margin: 0 auto;
        }
        .pricing-card {
          text-align: center;
          padding: var(--space-2xl) var(--space-xl);
          position: relative;
          overflow: hidden;
          transition: all 0.5s var(--ease-out-expo);
          opacity: 0.7;
        }
        .pricing-card--highlight {
          opacity: 1;
          transform: scale(1.04);
          border-color: rgba(255,255,255,0.12);
        }
        .pricing-card--featured {
          border-color: var(--green);
        }
        .pricing-card--featured.pricing-card--highlight {
          box-shadow: 0 20px 60px rgba(27, 138, 74, 0.15);
        }
        .pricing-badge {
          display: inline-block;
          padding: 4px 14px;
          background: var(--green);
          color: var(--white);
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          border-radius: var(--radius-full);
          margin-bottom: var(--space-md);
        }
        .pricing-plan-name {
          font-size: 1.3rem;
          margin-bottom: var(--space-md);
          color: var(--white);
        }
        .pricing-price {
          font-family: var(--font-heading);
          font-size: 2.2rem;
          font-weight: 900;
          margin-bottom: var(--space-lg);
          background: linear-gradient(135deg, var(--white) 0%, var(--carbon-100) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .pricing-includes {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: var(--space-sm);
        }
        .pricing-ideal {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: var(--space-xl);
        }
        .pricing-ideal-label {
          font-weight: 600;
          color: var(--text-secondary);
        }
        .pricing-cta {
          width: 100%;
          font-size: 0.85rem;
        }
        .pricing-glow {
          position: absolute;
          inset: -2px;
          border-radius: var(--radius-lg);
          background: conic-gradient(from var(--angle, 0deg), transparent, var(--green), transparent, var(--yellow), transparent);
          opacity: 0;
          z-index: -1;
          transition: opacity 0.5s;
          animation: rotateBorder 4s linear infinite;
        }
        .pricing-card--highlight .pricing-glow {
          opacity: 0.3;
        }
        @keyframes rotateBorder {
          0% { --angle: 0deg; }
          100% { --angle: 360deg; }
        }
        @property --angle {
          syntax: '<angle>';
          inherits: false;
          initial-value: 0deg;
        }

        @media (max-width: 768px) {
          .pricing-cards {
            grid-template-columns: 1fr;
            max-width: 400px;
          }
          .pricing-card { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
