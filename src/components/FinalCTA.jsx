import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTA() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.final-title', {
                scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
                y: 60, opacity: 0, filter: 'blur(8px)', duration: 1.2, ease: 'expo.out',
            });
            gsap.from('.final-sub', {
                scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
                y: 40, opacity: 0, duration: 1, ease: 'expo.out', delay: 0.2,
            });
            gsap.from('.final-ctas', {
                scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
                y: 30, opacity: 0, duration: 0.8, ease: 'expo.out', delay: 0.4,
            });

            // Ribbons converge animation
            gsap.from('.final-ribbon-left', {
                scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' },
                x: -200, opacity: 0, duration: 1.5, ease: 'expo.out',
            });
            gsap.from('.final-ribbon-right', {
                scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' },
                x: 200, opacity: 0, duration: 1.5, ease: 'expo.out',
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const scrollTo = (href) => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section ref={sectionRef} className="section final-cta">
            <div className="section-inner" style={{ textAlign: 'center', position: 'relative' }}>
                {/* Converging ribbons */}
                <svg className="final-ribbons" viewBox="0 0 1200 200" fill="none" preserveAspectRatio="none">
                    <defs>
                        <linearGradient id="finalRibbonL" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="transparent" />
                            <stop offset="100%" stopColor="#F5C518" />
                        </linearGradient>
                        <linearGradient id="finalRibbonR" x1="100%" y1="0%" x2="0%" y2="0%">
                            <stop offset="0%" stopColor="transparent" />
                            <stop offset="100%" stopColor="#111113" />
                        </linearGradient>
                    </defs>
                    <path className="final-ribbon-left" d="M0,100 Q300,50 600,100" stroke="url(#finalRibbonL)" strokeWidth="2" opacity="0.5" />
                    <path className="final-ribbon-right" d="M1200,100 Q900,50 600,100" stroke="url(#finalRibbonR)" strokeWidth="2" opacity="0.5" />
                </svg>

                {/* Glow */}
                <div className="final-glow" />

                <h2 className="section-title final-title" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', maxWidth: '800px', margin: '0 auto var(--space-lg)' }}>
                    Tu Mundial 2026 merece una mesa a la altura.
                </h2>
                <p className="final-sub" style={{ maxWidth: '500px', margin: '0 auto var(--space-2xl)', fontSize: '1.1rem' }}>
                    Arma tu set hoy y llega listo para el próximo partido.
                </p>
                <div className="final-ctas" style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button className="btn btn-primary" data-hover style={{ padding: '16px 40px', fontSize: '1rem' }} onClick={() => scrollTo('#personaliza')}>
                        Ordenar ahora
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                    <button className="btn btn-secondary" data-hover style={{ padding: '16px 40px', fontSize: '1rem' }} onClick={() => scrollTo('#personaliza')}>
                        Personalizar
                    </button>
                </div>

                {/* Specular sweep */}
                <div className="final-sweep" />
            </div>

            <style>{`
        .final-cta {
          padding: var(--space-5xl) var(--space-xl);
          position: relative;
          overflow: hidden;
          background: linear-gradient(180deg, #FFFFFF 0%, #f0faf4 50%, #FFFFFF 100%);
        }
        .final-ribbons {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        .final-glow {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(212, 175, 55, 0.12) 0%, transparent 70%);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }
        .final-sweep {
          position: absolute;
          top: 0;
          left: -100%;
          width: 200%;
          height: 100%;
          background: linear-gradient(90deg, transparent 45%, rgba(255,255,255,0.06) 50%, transparent 55%);
          animation: sweepFinal 6s ease-in-out infinite;
          pointer-events: none;
        }
        @keyframes sweepFinal {
          0% { transform: translateX(-30%); }
          100% { transform: translateX(30%); }
        }
      `}</style>
        </section>
    );
}
