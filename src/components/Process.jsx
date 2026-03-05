import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
    { title: 'Diseño 2026', desc: 'Elegimos paleta, estilo y acabados.', icon: '🎨' },
    { title: 'Corte preciso', desc: 'Medida perfecta, bordes limpios.', icon: '✂️' },
    { title: 'Impresión', desc: 'Color estable, sin saturación barata.', icon: '🖨️' },
    { title: 'Sellado', desc: 'Protección contra agua y manchas.', icon: '🛡️' },
    { title: 'Entrega', desc: 'Listo para el próximo partido.', icon: '📦' },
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
                                <stop offset="0%" stopColor="#F5C518" />
                                <stop offset="50%" stopColor="#2563EB" />
                                <stop offset="100%" stopColor="#DC2626" />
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
                                background: ['#F5C518', '#F5C518', '#2563EB', '#2563EB', '#DC2626'][i],
                                boxShadow: `0 0 20px ${['#F5C518', '#F5C518', '#2563EB', '#2563EB', '#DC2626'][i]}40`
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
