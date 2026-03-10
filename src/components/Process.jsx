import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
    { title: 'Diseño 2026', desc: 'Elegimos paleta, estilo y acabados.', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg> },
    { title: 'Corte preciso', desc: 'Medida perfecta, bordes limpios.', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" x2="8.12" y1="4" y2="15.88"/><line x1="14.47" x2="20" y1="14.48" y2="20"/><line x1="8.12" x2="12" y1="8.12" y2="12"/></svg> },
    { title: 'Impresión', desc: 'Color estable, sin saturación barata.', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg> },
    { title: 'Sellado', desc: 'Protección contra agua y manchas.', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> },
    { title: 'Entrega', desc: 'Listo para el próximo partido.', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg> },
];

export default function Process() {
    const sectionRef = useRef(null);
    const ribbonRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.process-title', {
                scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
                y: 50, opacity: 0, duration: 1, ease: 'expo.out',
            });

            // Animate ribbon drawing
            if (ribbonRef.current) {
                gsap.fromTo(ribbonRef.current,
                    { strokeDashoffset: 1000 },
                    {
                        strokeDashoffset: 0,
                        duration: 2,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top 60%',
                            end: 'bottom 40%',
                            scrub: 1,
                        },
                    }
                );
            }

            document.querySelectorAll('.process-step').forEach((el, i) => {
                gsap.from(el, {
                    scrollTrigger: { trigger: el, start: 'top 85%' },
                    x: i % 2 === 0 ? -40 : 40,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'expo.out',
                });
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="section process" id="proceso">
            <div className="section-inner">
                <h2 className="section-title process-title" style={{ textAlign: 'center' }}>
                    De diseño a mesa en 5 pasos
                </h2>

                <div className="process-timeline">
                    {/* SVG Ribbon */}
                    <svg className="process-ribbon" viewBox="0 0 4 600" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id="processRibbonGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#D4AF37" />
                                <stop offset="50%" stopColor="#111113" />
                                <stop offset="100%" stopColor="#D4AF37" />
                            </linearGradient>
                        </defs>
                        <line
                            ref={ribbonRef}
                            x1="2" y1="0" x2="2" y2="600"
                            stroke="url(#processRibbonGrad)"
                            strokeWidth="3"
                            strokeDasharray="1000"
                            strokeDashoffset="1000"
                            strokeLinecap="round"
                        />
                    </svg>

                    {steps.map((step, i) => (
                        <div key={i} className="process-step">
                            <div className="process-dot" style={{
                                background: ['#D4AF37', '#111113', '#D4AF37', '#111113', '#D4AF37'][i],
                                boxShadow: `0 0 20px ${['#D4AF37', '#000000', '#D4AF37', '#000000', '#D4AF37'][i]}40`
                            }}>
                                <span>{step.icon}</span>
                            </div>
                            <div className="process-content card">
                                <div className="process-num">0{i + 1}</div>
                                <h3 className="process-step-title">{step.title}</h3>
                                <p className="process-step-desc">{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        .process {
          background: #FFFFFF;
        }
        .process-timeline {
          position: relative;
          max-width: 600px;
          margin: var(--space-3xl) auto 0;
          padding-left: 40px;
        }
        .process-ribbon {
          position: absolute;
          left: 15px;
          top: 0;
          bottom: 0;
          width: 4px;
          height: 100%;
        }
        .process-step {
          display: flex;
          align-items: flex-start;
          gap: var(--space-lg);
          margin-bottom: var(--space-xl);
          position: relative;
        }
        .process-dot {
          width: 36px;
          height: 36px;
          min-width: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.9rem;
          position: relative;
          z-index: 2;
        }
        .process-content {
          flex: 1;
          padding: var(--space-lg);
        }
        .process-num {
          font-family: var(--font-heading);
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--text-muted);
          letter-spacing: 0.1em;
          margin-bottom: var(--space-xs);
        }
        .process-step-title {
          font-size: 1.1rem;
          color: var(--text-primary);
          margin-bottom: var(--space-xs);
        }
        .process-step-desc {
          font-size: 0.9rem;
          color: var(--text-muted);
        }
      `}</style>
        </section>
    );
}
