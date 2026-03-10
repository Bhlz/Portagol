import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Coaster3D from './Coaster3D';

gsap.registerPlugin(ScrollTrigger);

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Data
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
const SETS = [2, 4, 6, 8];
const MATERIALS = [
  {
    id: 'cork',
    name: 'Corcho Premium',
    desc: 'Natural, cálido, clásico. El favorito para el hogar.',
    price: 0,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>,
  },
  {
    id: 'mdf',
    name: 'MDF Sellado',
    desc: 'Extra durabilidad con acabado sellado resistente al agua.',
    price: 20,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  },
  {
    id: 'acrylic',
    name: 'Acrílico Frost',
    desc: 'Translúcido, moderno, premium. Efecto hielo elegante.',
    price: 45,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/></svg>,
    badge: 'Pro',
  },
];
const BASE_COLORS = [
  { id: 'green', name: 'Verde', hex: '#1B8A4A' },
  { id: 'black', name: 'Negro', hex: '#1A1A1D' },
  { id: 'white', name: 'Blanco', hex: '#E8E8EC' },
  { id: 'navy', name: 'Azul Marino', hex: '#0F1B3D' },
  { id: 'burgundy', name: 'Vino', hex: '#6B1D3A' },
];
const ACCENTS = [
  { id: 'yellow', name: 'Amarillo', hex: '#F5C518' },
  { id: 'blue', name: 'Azul', hex: '#2563EB' },
  { id: 'red', name: 'Rojo', hex: '#DC2626' },
  { id: 'gold', name: 'Dorado', hex: '#D4A037' },
  { id: 'silver', name: 'Plata', hex: '#B0B0B8' },
  { id: 'tri', name: 'Tricolor', hex: 'linear-gradient(135deg, #006341, #FFFFFF, #CE1126)' },
];

const TEAM_PRESETS = [
  { name: 'México', flag: '🇲🇽', base: 'green', accent: 'red' },
  { name: 'Brasil', flag: '🇧🇷', base: 'green', accent: 'yellow' },
  { name: 'Argentina', flag: '🇦🇷', base: 'white', accent: 'blue' },
  { name: 'Alemania', flag: '🇩🇪', base: 'black', accent: 'yellow' },
  { name: 'Francia', flag: '🇫🇷', base: 'navy', accent: 'red' },
  { name: 'España', flag: '🇪🇸', base: 'burgundy', accent: 'yellow' },
];

const STEPS = [
  { id: 0, label: 'Set', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg> },
  { id: 1, label: 'Material', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg> },
  { id: 2, label: 'Color', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg> },
  { id: 3, label: 'Texto', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg> },
  { id: 4, label: 'Resumen', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg> },
];

const BASE_PRICE = 149;

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Component
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
export default function Configurator() {
  const sectionRef = useRef(null);
  const panelRef = useRef(null);
  const [step, setStep] = useState(0);
  const [config, setConfig] = useState({
    set: 4,
    material: 'cork',
    baseColor: 'green',
    accent: 'yellow',
    name: '',
    number: '',
    phrase: '',
  });
  const [added, setAdded] = useState(false);
  const [direction, setDirection] = useState(1); // 1=forward, -1=back

  const price = (() => {
    const mat = MATERIALS.find(m => m.id === config.material);
    const setMultiplier = config.set / 2;
    const personalizationFee = (config.name || config.number || config.phrase) ? 30 : 0;
    return BASE_PRICE * setMultiplier + (mat?.price || 0) * (config.set / 2) + personalizationFee;
  })();

  const update = useCallback((key, val) => {
    setConfig(c => ({ ...c, [key]: val }));
    setAdded(false);
  }, []);

  const applyTeamPreset = useCallback((preset) => {
    setConfig(c => ({ ...c, baseColor: preset.base, accent: preset.accent }));
    setAdded(false);
  }, []);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  };

  const goTo = (newStep) => {
    setDirection(newStep > step ? 1 : -1);
    setStep(newStep);
  };

  const next = () => { if (step < 4) goTo(step + 1); };
  const prev = () => { if (step > 0) goTo(step - 1); };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.config-header', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 50, opacity: 0, duration: 1, ease: 'expo.out',
      });
      gsap.from('.config-body', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        y: 40, opacity: 0, duration: 0.9, ease: 'expo.out', delay: 0.2,
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Step transition animation
  useEffect(() => {
    if (panelRef.current) {
      gsap.fromTo(panelRef.current,
        { opacity: 0, x: direction * 40 },
        { opacity: 1, x: 0, duration: 0.45, ease: 'expo.out' }
      );
    }
  }, [step, direction]);

  const baseColorHex = BASE_COLORS.find(c => c.id === config.baseColor)?.hex || '#1B8A4A';
  const accentHex = ACCENTS.find(a => a.id === config.accent)?.hex || '#F5C518';

  /* ── Step renderers ── */
  const renderStepContent = () => {
    switch (step) {
      case 0:
        return (
          <div className="cfg-step" key="step0">
            <h3 className="cfg-step-title">¿Cuántos portavasos necesitas?</h3>
            <p className="cfg-step-desc">Elige el tamaño perfecto para tus reuniones mundialistas.</p>
            <div className="cfg-set-grid">
              {SETS.map(s => (
                <button
                  key={s}
                  className={`cfg-set-card ${config.set === s ? 'cfg-set-card--active' : ''}`}
                  onClick={() => update('set', s)}
                >
                  <span className="cfg-set-count">{s}</span>
                  <span className="cfg-set-label">piezas</span>
                  <span className="cfg-set-price">${BASE_PRICE * s / 2} MXN</span>
                  {s === 4 && <span className="cfg-popular">Popular</span>}
                </button>
              ))}
            </div>
          </div>
        );
      case 1:
        return (
          <div className="cfg-step" key="step1">
            <h3 className="cfg-step-title">Elige el material</h3>
            <p className="cfg-step-desc">Cada uno pensado para diferente estilo y uso.</p>
            <div className="cfg-material-list">
              {MATERIALS.map(m => (
                <button
                  key={m.id}
                  className={`cfg-material-card ${config.material === m.id ? 'cfg-material-card--active' : ''}`}
                  onClick={() => update('material', m.id)}
                >
                  <div className="cfg-material-header">
                    <span className="cfg-material-icon">{m.icon}</span>
                    <div>
                      <span className="cfg-material-name">{m.name}</span>
                      {m.badge && <span className="cfg-badge">{m.badge}</span>}
                    </div>
                    {m.price > 0 && <span className="cfg-material-extra">+${m.price}/pza</span>}
                  </div>
                  <p className="cfg-material-desc">{m.desc}</p>
                  {config.material === m.id && (
                    <div className="cfg-material-check">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path d="M5 13l4 4L19 7" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="cfg-step" key="step2">
            <h3 className="cfg-step-title">Colores</h3>
            <p className="cfg-step-desc">O selecciona un preset de selección.</p>

            {/* Team Presets */}
            <div className="cfg-team-row">
              {TEAM_PRESETS.map(t => (
                <button
                  key={t.name}
                  className={`cfg-team-btn ${config.baseColor === t.base && config.accent === t.accent ? 'cfg-team-btn--active' : ''}`}
                  onClick={() => applyTeamPreset(t)}
                  title={t.name}
                >
                  <span className="cfg-team-flag">{t.flag}</span>
                  <span className="cfg-team-name">{t.name}</span>
                </button>
              ))}
            </div>

            <div className="cfg-color-section">
              <label className="cfg-label">Color del borde</label>
              <div className="cfg-color-row">
                {BASE_COLORS.map(c => (
                  <button
                    key={c.id}
                    className={`cfg-swatch ${config.baseColor === c.id ? 'cfg-swatch--active' : ''}`}
                    style={{ '--swatch-color': c.hex }}
                    onClick={() => update('baseColor', c.id)}
                    title={c.name}
                  >
                    <span className="cfg-swatch-inner" />
                    {config.baseColor === c.id && (
                      <svg className="cfg-swatch-check" width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M5 13l4 4L19 7" stroke={c.id === 'white' ? '#000' : '#fff'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                    <span className="cfg-swatch-label">{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="cfg-color-section">
              <label className="cfg-label">Acento / Ribbon</label>
              <div className="cfg-color-row">
                {ACCENTS.map(a => (
                  <button
                    key={a.id}
                    className={`cfg-swatch ${config.accent === a.id ? 'cfg-swatch--active' : ''}`}
                    style={{ '--swatch-color': a.hex }}
                    onClick={() => update('accent', a.id)}
                    title={a.name}
                  >
                    <span className="cfg-swatch-inner" />
                    {config.accent === a.id && (
                      <svg className="cfg-swatch-check" width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M5 13l4 4L19 7" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                    <span className="cfg-swatch-label">{a.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="cfg-step" key="step3">
            <h3 className="cfg-step-title">Personalización</h3>
            <p className="cfg-step-desc">Hazlo único. Agrega tu nombre, número o frase. (+$30 MXN)</p>
            <div className="cfg-input-group">
              <div className="cfg-field">
                <label className="cfg-field-label">
                  <span className="cfg-field-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span> Nombre
                </label>
                <div className="cfg-input-wrap">
                  <input
                    type="text"
                    placeholder="Ej: HERNÁNDEZ"
                    maxLength={12}
                    value={config.name}
                    onChange={e => update('name', e.target.value.toUpperCase())}
                    className="cfg-input"
                  />
                  <span className="cfg-char-count">{config.name.length}/12</span>
                </div>
              </div>
              <div className="cfg-field">
                <label className="cfg-field-label">
                  <span className="cfg-field-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/></svg></span> Número
                </label>
                <div className="cfg-input-wrap">
                  <input
                    type="text"
                    placeholder="Ej: 10"
                    maxLength={2}
                    value={config.number}
                    onChange={e => update('number', e.target.value.replace(/\D/g, ''))}
                    className="cfg-input cfg-input--number"
                  />
                </div>
              </div>
              <div className="cfg-field">
                <label className="cfg-field-label">
                  <span className="cfg-field-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span> Frase
                </label>
                <div className="cfg-input-wrap">
                  <input
                    type="text"
                    placeholder='Ej: "Sí se puede"'
                    maxLength={18}
                    value={config.phrase}
                    onChange={e => update('phrase', e.target.value)}
                    className="cfg-input"
                  />
                  <span className="cfg-char-count">{config.phrase.length}/18</span>
                </div>
              </div>
            </div>

            {/* Live text preview */}
            {(config.name || config.number || config.phrase) && (
              <div className="cfg-text-preview">
                <span className="cfg-text-preview-label">Vista previa del texto:</span>
                <div className="cfg-text-preview-box" style={{ background: baseColorHex, color: accentHex.includes('gradient') ? '#F5C518' : accentHex }}>
                  {config.name && <div className="cfg-preview-name">{config.name}</div>}
                  {config.number && <div className="cfg-preview-number">{config.number}</div>}
                  {config.phrase && <div className="cfg-preview-phrase">"{config.phrase}"</div>}
                </div>
              </div>
            )}
          </div>
        );
      case 4:
        return (
          <div className="cfg-step" key="step4">
            <h3 className="cfg-step-title">Tu set PORTAGOL</h3>
            <p className="cfg-step-desc">Revisa tu configuración antes de agregar al carrito.</p>
            <div className="cfg-summary">
              <div className="cfg-summary-row">
                <span className="cfg-summary-key">Cantidad</span>
                <span className="cfg-summary-val">{config.set} piezas</span>
              </div>
              <div className="cfg-summary-row">
                <span className="cfg-summary-key">Material</span>
                <span className="cfg-summary-val">{MATERIALS.find(m => m.id === config.material)?.name}</span>
              </div>
              <div className="cfg-summary-row">
                <span className="cfg-summary-key">Color</span>
                <span className="cfg-summary-val" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="cfg-sum-dot" style={{ background: baseColorHex }} />
                  {BASE_COLORS.find(c => c.id === config.baseColor)?.name}
                  <span style={{ color: '#999' }}>/</span>
                  <span className="cfg-sum-dot" style={{ background: accentHex.includes('gradient') ? '#F5C518' : accentHex }} />
                  {ACCENTS.find(a => a.id === config.accent)?.name}
                </span>
              </div>
              {(config.name || config.number || config.phrase) && (
                <div className="cfg-summary-row">
                  <span className="cfg-summary-key">Personalización</span>
                  <span className="cfg-summary-val">
                    {[config.name, config.number, config.phrase].filter(Boolean).join(' · ')}
                  </span>
                </div>
              )}
              <div className="cfg-summary-divider" />
              <div className="cfg-summary-row cfg-summary-row--total">
                <span className="cfg-summary-key">Total</span>
                <span className="cfg-summary-val cfg-summary-price">${price} MXN</span>
              </div>
            </div>

            <button
              className={`btn btn-primary cfg-cta ${added ? 'cfg-cta--added' : ''}`}
              onClick={handleAdd}
            >
              {added ? (
                <><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg> Agregado al carrito</>
              ) : (
                <><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4H6zM3 6h18M16 10a4 4 0 01-8 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg> Agregar al carrito — ${price} MXN</>
              )}
            </button>

            {/* Confetti */}
            {added && (
              <div className="cfg-confetti">
                {[...Array(8)].map((_, i) => (
                  <span
                    key={i}
                    className="cfg-confetti-particle"
                    style={{
                      '--x': `${Math.random() * 240 - 120}px`,
                      '--y': `${-Math.random() * 140 - 40}px`,
                      '--r': `${Math.random() * 360}deg`,
                      '--delay': `${i * 0.04}s`,
                      background: ['#D4AF37', '#F5C518', '#FFFFFF', '#EAEAEF', '#111113'][i % 5],
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section ref={sectionRef} className="section config" id="personaliza">
      <div className="section-inner">
        <div className="config-header">
          <span className="cfg-overline">Configurador</span>
          <h2 className="section-title">Hazlo tuyo. Como tu jersey.</h2>
          <p className="section-subtitle">
            Pon tu nombre, número, apodo o una frase para tu grupo. Ideal para ver todos los partidos juntos.
          </p>
        </div>

        <div className="config-body">
          {/* Progress bar */}
          <div className="cfg-progress">
            {STEPS.map((s, i) => (
              <button
                key={s.id}
                className={`cfg-progress-step ${step === i ? 'cfg-progress-step--active' : ''} ${step > i ? 'cfg-progress-step--done' : ''}`}
                onClick={() => goTo(i)}
              >
                <span className="cfg-progress-dot">
                  {step > i ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  ) : (
                    <span>{s.icon}</span>
                  )}
                </span>
                <span className="cfg-progress-label">{s.label}</span>
              </button>
            ))}
            <div className="cfg-progress-bar">
              <div className="cfg-progress-fill" style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }} />
            </div>
          </div>

          <div className="cfg-layout">
            {/* 3D Preview */}
            <div className="cfg-preview">
              <div className="cfg-3d-card">
                <Coaster3D
                  color={baseColorHex}
                  material={config.material}
                  name={config.name}
                  number={config.number}
                  phrase={config.phrase}
                  height="100%"
                />
                {/* Text overlay on 3D */}
                {(config.name || config.number) && (
                  <div className="cfg-overlay-text">
                    {config.name && <div className="cfg-ov-name">{config.name}</div>}
                    {config.number && <div className="cfg-ov-number">{config.number}</div>}
                  </div>
                )}
              </div>

              {/* Mobile price bar */}
              <div className="cfg-mobile-price">
                <div>
                  <span className="cfg-mp-label">Total</span>
                  <span className="cfg-mp-value">${price} MXN</span>
                </div>
                <span className="cfg-mp-step">Paso {step + 1} de {STEPS.length}</span>
              </div>
            </div>

            {/* Step panel */}
            <div className="cfg-panel">
              <div ref={panelRef} className="cfg-step-content">
                {renderStepContent()}
              </div>

              {/* Navigation */}
              {step < 4 && (
                <div className="cfg-nav">
                  <button className="cfg-nav-btn cfg-nav-btn--back" onClick={prev} disabled={step === 0}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    Atrás
                  </button>
                  <button className="cfg-nav-btn cfg-nav-btn--next" onClick={next}>
                    {step === 3 ? 'Ver resumen' : 'Siguiente'}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
                </div>
              )}
              {step === 4 && (
                <button className="cfg-nav-btn cfg-nav-btn--back cfg-edit-btn" onClick={() => goTo(0)}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  Editar configuración
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        /* ─── Section ─── */
        .config {
          background: linear-gradient(180deg, #F5F5F7 0%, #FFFFFF 50%, #F5F5F7 100%);
          position: relative;
          overflow: hidden;
        }
        .config::before {
          content: '';
          position: absolute;
          top: -200px;
          right: -200px;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(27,138,74,0.07) 0%, transparent 70%);
          pointer-events: none;
        }
        .config::after {
          content: '';
          position: absolute;
          bottom: -150px;
          left: -150px;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(245,197,24,0.06) 0%, transparent 70%);
          pointer-events: none;
        }

        /* ─── Header ─── */
        .config-header {
          text-align: center;
          margin-bottom: var(--space-3xl);
          position: relative;
          z-index: 1;
        }
        .config-header .section-subtitle {
          margin-left: auto;
          margin-right: auto;
        }
        .cfg-overline {
          display: inline-block;
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: #D4AF37;
          background: rgba(212,175,55,0.1);
          padding: 4px 14px;
          border-radius: var(--radius-full);
          margin-bottom: var(--space-md);
        }

        /* ─── Body ─── */
        .config-body {
          position: relative;
          z-index: 1;
        }

        /* ─── Progress Bar ─── */
        .cfg-progress {
          display: flex;
          justify-content: center;
          gap: clamp(16px, 4vw, 48px);
          margin-bottom: var(--space-3xl);
          position: relative;
          padding-bottom: 6px;
        }
        .cfg-progress-bar {
          position: absolute;
          bottom: 0;
          left: 10%;
          right: 10%;
          height: 3px;
          background: rgba(0,0,0,0.08);
          border-radius: 3px;
        }
        .cfg-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #D4AF37, #F5C518);
          border-radius: 3px;
          transition: width 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .cfg-progress-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          background: none;
          border: none;
          cursor: pointer;
          position: relative;
          z-index: 2;
          padding: 0;
        }
        .cfg-progress-dot {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.1rem;
          background: rgba(0,0,0,0.05);
          border: 2px solid transparent;
          transition: all 0.3s;
          color: var(--text-muted);
        }
        .cfg-progress-step--active .cfg-progress-dot {
          background: #111113;
          border-color: #111113;
          color: #D4AF37;
          box-shadow: 0 4px 16px rgba(0,0,0,0.1);
          transform: scale(1.1);
        }
        .cfg-progress-step--done .cfg-progress-dot {
          background: rgba(212,175,55,0.15);
          border-color: #D4AF37;
          color: #D4AF37;
        }
        .cfg-progress-label {
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
          transition: color 0.3s;
        }
        .cfg-progress-step--active .cfg-progress-label {
          color: var(--green);
        }
        .cfg-progress-step--done .cfg-progress-label {
          color: var(--text-secondary);
        }

        /* ─── Layout ─── */
        .cfg-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-3xl);
          align-items: start;
        }

        /* ─── Preview ─── */
        .cfg-preview {
          position: sticky;
          top: calc(var(--header-height) + var(--space-xl));
        }
        .cfg-3d-card {
          background: rgba(255,255,255,0.6);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-radius: var(--radius-xl);
          border: 1px solid rgba(0,0,0,0.06);
          overflow: hidden;
          height: 420px;
          position: relative;
          box-shadow: 0 8px 40px rgba(0,0,0,0.06);
        }
        .cfg-overlay-text {
          position: absolute;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          text-align: center;
          pointer-events: none;
          animation: fadeSlideUp 0.4s ease;
        }
        .cfg-ov-name {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.1rem;
          color: var(--text-primary);
          letter-spacing: 0.05em;
          text-shadow: 0 1px 3px rgba(0,0,0,0.08);
        }
        .cfg-ov-number {
          font-family: var(--font-heading);
          font-weight: 900;
          font-size: 2rem;
          line-height: 1;
          background: linear-gradient(135deg, var(--green), var(--yellow));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateX(-50%) translateY(10px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }

        .cfg-mobile-price {
          display: none;
        }

        /* ─── Panel ─── */
        .cfg-panel {
          min-height: 400px;
          display: flex;
          flex-direction: column;
        }
        .cfg-step-content {
          flex: 1;
        }

        /* ─── Steps shared ─── */
        .cfg-step-title {
          font-size: 1.5rem;
          font-weight: 800;
          margin-bottom: 6px;
          color: var(--text-primary);
        }
        .cfg-step-desc {
          font-size: 0.9rem;
          color: var(--text-muted);
          margin-bottom: var(--space-xl);
          line-height: 1.6;
        }
        .cfg-label {
          display: block;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          margin-bottom: var(--space-sm);
        }

        /* ─── Step 0: Set ─── */
        .cfg-set-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-md);
        }
        .cfg-set-card {
          background: rgba(255,255,255,0.7);
          backdrop-filter: blur(12px);
          border: 2px solid rgba(0,0,0,0.06);
          border-radius: var(--radius-lg);
          padding: var(--space-lg) var(--space-md);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          cursor: pointer;
          transition: all 0.3s;
          position: relative;
          overflow: hidden;
        }
        .cfg-set-card:hover {
          border-color: rgba(27,138,74,0.3);
          transform: translateY(-2px);
          box-shadow: 0 4px 20px rgba(0,0,0,0.06);
        }
        .cfg-set-card--active {
          border-color: var(--green);
          background: rgba(27,138,74,0.08);
          box-shadow: 0 4px 24px rgba(27,138,74,0.15);
        }
        .cfg-set-count {
          font-family: var(--font-heading);
          font-size: 2.2rem;
          font-weight: 900;
          color: var(--text-primary);
          line-height: 1;
        }
        .cfg-set-card--active .cfg-set-count {
          color: var(--green);
        }
        .cfg-set-label {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-muted);
          font-weight: 600;
        }
        .cfg-set-price {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-secondary);
          margin-top: 4px;
        }
        .cfg-popular {
          position: absolute;
          top: 8px;
          right: -20px;
          font-size: 0.55rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          background: var(--green);
          color: #fff;
          padding: 2px 24px;
          transform: rotate(45deg);
        }

        /* ─── Step 1: Material ─── */
        .cfg-material-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }
        .cfg-material-card {
          background: rgba(255,255,255,0.7);
          backdrop-filter: blur(12px);
          border: 2px solid rgba(0,0,0,0.06);
          border-radius: var(--radius-lg);
          padding: var(--space-lg);
          text-align: left;
          cursor: pointer;
          transition: all 0.3s;
          position: relative;
          overflow: hidden;
        }
        .cfg-material-card:hover {
          border-color: rgba(27,138,74,0.3);
          box-shadow: 0 4px 20px rgba(0,0,0,0.06);
        }
        .cfg-material-card--active {
          border-color: var(--green);
          background: rgba(27,138,74,0.06);
          box-shadow: 0 4px 24px rgba(27,138,74,0.12);
        }
        .cfg-material-header {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          margin-bottom: 6px;
        }
        .cfg-material-icon {
          font-size: 1.5rem;
        }
        .cfg-material-name {
          font-weight: 700;
          font-size: 1rem;
          color: var(--text-primary);
        }
        .cfg-badge {
          font-size: 0.6rem;
          padding: 2px 8px;
          border-radius: var(--radius-full);
          background: linear-gradient(135deg, #F5C518, #D4A037);
          color: #111;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-left: 6px;
        }
        .cfg-material-extra {
          margin-left: auto;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--green);
        }
        .cfg-material-desc {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.5;
          padding-left: 40px;
        }
        .cfg-material-check {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: var(--green);
          display: flex;
          align-items: center;
          justify-content: center;
          animation: popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        @keyframes popIn {
          from { transform: scale(0); }
          to { transform: scale(1); }
        }

        /* ─── Step 2: Colors ─── */
        .cfg-team-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: var(--space-xl);
        }
        .cfg-team-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: var(--radius-full);
          background: rgba(255,255,255,0.7);
          backdrop-filter: blur(8px);
          border: 1.5px solid rgba(0,0,0,0.08);
          cursor: pointer;
          transition: all 0.3s;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
        }
        .cfg-team-btn:hover {
          border-color: rgba(27,138,74,0.3);
          transform: translateY(-1px);
          box-shadow: 0 2px 12px rgba(0,0,0,0.06);
        }
        .cfg-team-btn--active {
          border-color: var(--green);
          background: rgba(27,138,74,0.08);
          color: var(--green);
        }
        .cfg-team-flag {
          font-size: 1.2rem;
        }
        .cfg-team-name {
          font-size: 0.75rem;
        }

        .cfg-color-section {
          margin-bottom: var(--space-lg);
        }
        .cfg-color-row {
          display: flex;
          gap: var(--space-md);
          flex-wrap: wrap;
        }
        .cfg-swatch {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          background: none;
          border: none;
          padding: 0;
          position: relative;
        }
        .cfg-swatch-inner {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: var(--swatch-color);
          border: 3px solid transparent;
          transition: all 0.3s;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        .cfg-swatch:hover .cfg-swatch-inner {
          transform: scale(1.15);
          box-shadow: 0 4px 16px rgba(0,0,0,0.15);
        }
        .cfg-swatch--active .cfg-swatch-inner {
          border-color: var(--green);
          transform: scale(1.1);
          box-shadow: 0 4px 20px rgba(27,138,74,0.25);
        }
        .cfg-swatch-check {
          position: absolute;
          top: 16px;
          left: 50%;
          transform: translateX(-50%);
          animation: popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .cfg-swatch-label {
          font-size: 0.65rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        /* ─── Step 3: Personalización ─── */
        .cfg-input-group {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }
        .cfg-field-label {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 6px;
        }
        .cfg-field-icon {
          font-size: 1rem;
        }
        .cfg-input-wrap {
          position: relative;
        }
        .cfg-input {
          width: 100%;
          padding: 14px 18px;
          background: rgba(255,255,255,0.8);
          backdrop-filter: blur(8px);
          border: 2px solid rgba(0,0,0,0.08);
          border-radius: var(--radius-md);
          color: var(--text-primary);
          font-family: var(--font-body);
          font-size: 0.95rem;
          font-weight: 500;
          outline: none;
          transition: all 0.3s;
          letter-spacing: 0.02em;
        }
        .cfg-input:focus {
          border-color: var(--green);
          box-shadow: 0 0 0 4px rgba(27,138,74,0.1);
        }
        .cfg-input::placeholder {
          color: var(--text-muted);
          font-weight: 400;
        }
        .cfg-input--number {
          max-width: 120px;
          text-align: center;
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 800;
        }
        .cfg-char-count {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 0.7rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .cfg-text-preview {
          margin-top: var(--space-xl);
          animation: fadeSlideUp 0.4s ease;
        }
        .cfg-text-preview-label {
          display: block;
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          margin-bottom: 8px;
        }
        .cfg-text-preview-box {
          border-radius: var(--radius-lg);
          padding: var(--space-lg) var(--space-xl);
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 4px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        }
        .cfg-preview-name {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1rem;
          letter-spacing: 0.1em;
        }
        .cfg-preview-number {
          font-family: var(--font-heading);
          font-weight: 900;
          font-size: 2.5rem;
          line-height: 1;
        }
        .cfg-preview-phrase {
          font-size: 0.8rem;
          font-style: italic;
          opacity: 0.8;
        }

        /* ─── Step 4: Summary ─── */
        .cfg-summary {
          background: rgba(255,255,255,0.7);
          backdrop-filter: blur(16px);
          border-radius: var(--radius-lg);
          border: 1px solid rgba(0,0,0,0.06);
          padding: var(--space-xl);
          margin-bottom: var(--space-xl);
          box-shadow: 0 4px 24px rgba(0,0,0,0.04);
        }
        .cfg-summary-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 0;
        }
        .cfg-summary-key {
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .cfg-summary-val {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
        }
        .cfg-sum-dot {
          display: inline-block;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 1px solid rgba(0,0,0,0.1);
        }
        .cfg-summary-divider {
          height: 1px;
          background: rgba(0,0,0,0.08);
          margin: 8px 0;
        }
        .cfg-summary-row--total {
          padding-top: 14px;
        }
        .cfg-summary-price {
          font-family: var(--font-heading);
          font-size: 1.6rem;
          font-weight: 800;
          background: linear-gradient(90deg, var(--yellow), var(--yellow-warm));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .cfg-cta {
          width: 100%;
          padding: 18px;
          font-size: 1.05rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          position: relative;
          overflow: hidden;
        }
        .cfg-cta--added {
          background: var(--green) !important;
          animation: bounceAdd 0.5s var(--ease-out-back);
        }
        @keyframes bounceAdd {
          0% { transform: scale(1); }
          30% { transform: scale(0.95); }
          60% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        .cfg-confetti {
          position: relative;
          height: 0;
          display: flex;
          justify-content: center;
          pointer-events: none;
        }
        .cfg-confetti-particle {
          position: absolute;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          top: -20px;
          animation: confettiFloat 1.2s var(--ease-out-expo) forwards;
          animation-delay: var(--delay);
        }
        @keyframes confettiFloat {
          0% { transform: translate(0, 0) rotate(0deg); opacity: 1; }
          100% { transform: translate(var(--x), var(--y)) rotate(var(--r)); opacity: 0; }
        }

        /* ─── Navigation ─── */
        .cfg-nav {
          display: flex;
          justify-content: space-between;
          margin-top: var(--space-xl);
          padding-top: var(--space-lg);
          border-top: 1px solid rgba(0,0,0,0.06);
        }
        .cfg-nav-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          border-radius: var(--radius-full);
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          border: none;
        }
        .cfg-nav-btn--back {
          background: rgba(0,0,0,0.04);
          color: var(--text-secondary);
        }
        .cfg-nav-btn--back:hover:not(:disabled) {
          background: rgba(0,0,0,0.08);
        }
        .cfg-nav-btn--back:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }
        .cfg-nav-btn--next {
          background: var(--green);
          color: #fff;
          box-shadow: 0 4px 16px rgba(27,138,74,0.3);
        }
        .cfg-nav-btn--next:hover {
          box-shadow: 0 6px 24px rgba(27,138,74,0.4);
          transform: translateY(-1px);
        }
        .cfg-edit-btn {
          margin-top: var(--space-md);
        }

        /* ─── Mobile ─── */
        @media (max-width: 900px) {
          .cfg-layout {
            grid-template-columns: 1fr;
          }
          .cfg-preview {
            position: relative;
            top: 0;
          }
          .cfg-3d-card {
            height: 300px;
            max-width: 380px;
            margin: 0 auto;
          }
          .cfg-mobile-price {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px 16px;
            margin-top: var(--space-md);
            background: rgba(255,255,255,0.8);
            backdrop-filter: blur(12px);
            border-radius: var(--radius-md);
            border: 1px solid rgba(0,0,0,0.06);
          }
          .cfg-mp-label {
            font-size: 0.75rem;
            color: var(--text-muted);
            display: block;
          }
          .cfg-mp-value {
            font-family: var(--font-heading);
            font-weight: 800;
            font-size: 1.3rem;
            background: linear-gradient(90deg, var(--yellow), var(--yellow-warm));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          .cfg-mp-step {
            font-size: 0.7rem;
            color: var(--text-muted);
            font-weight: 500;
          }
          .cfg-set-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .cfg-progress-label {
            display: none;
          }
          .cfg-progress-dot {
            width: 36px;
            height: 36px;
            font-size: 0.95rem;
          }
          .cfg-team-row {
            justify-content: center;
          }
          .cfg-color-row {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
