import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Coaster3D from './Coaster3D';

gsap.registerPlugin(ScrollTrigger);

const SETS = [2, 4, 6, 8];
const MATERIALS = [
  { id: 'cork', name: 'Corcho Premium', price: 0 },
  { id: 'mdf', name: 'MDF Sellado', price: 20 },
  { id: 'acrylic', name: 'Acrílico Frost', price: 45, badge: 'Pro' },
];
const BASE_COLORS = [
  { id: 'green', name: 'Verde', hex: '#1B8A4A' },
  { id: 'black', name: 'Negro', hex: '#1A1A1D' },
  { id: 'white', name: 'Blanco', hex: '#E8E8EC' },
];
const ACCENTS = [
  { id: 'yellow', name: 'Amarillo', hex: '#F5C518' },
  { id: 'blue', name: 'Azul', hex: '#2563EB' },
  { id: 'red', name: 'Rojo', hex: '#DC2626' },
  { id: 'tri', name: 'Tricolor', hex: 'linear-gradient(90deg, #F5C518, #2563EB, #DC2626)' },
];

const BASE_PRICE = 149;

export default function Configurator() {
  const sectionRef = useRef(null);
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

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.config-header', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 50, opacity: 0, duration: 1, ease: 'expo.out',
      });
      gsap.from('.config-panel', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        y: 40, opacity: 0, duration: 0.9, ease: 'expo.out', delay: 0.2,
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const baseColor = BASE_COLORS.find(c => c.id === config.baseColor)?.hex || '#1B8A4A';
  const accentColor = ACCENTS.find(a => a.id === config.accent)?.hex || '#F5C518';

  return (
    <section ref={sectionRef} className="section config" id="personaliza">
      <div className="section-inner">
        <div className="config-header">
          <h2 className="section-title">Hazlo tuyo. Como tu jersey.</h2>
          <p className="section-subtitle">
            Pon tu nombre, número, apodo o una frase para tu grupo. Ideal para ver todos los partidos juntos.
          </p>
        </div>

        <div className="config-layout">
          {/* Preview */}
          <div className="config-preview">
            <div className="config-3d">
              <Coaster3D
                color={baseColor}
                accentColor={typeof accentColor === 'string' && !accentColor.includes('gradient') ? accentColor : '#F5C518'}
                height="400px"
              />
            </div>
            <div className="config-price-display">
              <span className="config-price-label">Total</span>
              <span className="config-price-value">${price} MXN</span>
            </div>
          </div>

          {/* Controls */}
          <div className="config-panel">
            {/* Set Size */}
            <div className="config-group">
              <label className="config-label">Tamaño del set</label>
              <div className="config-chips">
                {SETS.map(s => (
                  <button
                    key={s}
                    className={`config-chip ${config.set === s ? 'config-chip--active' : ''}`}
                    onClick={() => update('set', s)}
                    data-hover
                  >
                    {s} pzas
                  </button>
                ))}
              </div>
            </div>

            {/* Material */}
            <div className="config-group">
              <label className="config-label">Material</label>
              <div className="config-chips">
                {MATERIALS.map(m => (
                  <button
                    key={m.id}
                    className={`config-chip ${config.material === m.id ? 'config-chip--active' : ''}`}
                    onClick={() => update('material', m.id)}
                    data-hover
                  >
                    {m.name}
                    {m.badge && <span className="config-badge">{m.badge}</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Base Color */}
            <div className="config-group">
              <label className="config-label">Color base</label>
              <div className="config-colors">
                {BASE_COLORS.map(c => (
                  <button
                    key={c.id}
                    className={`config-color ${config.baseColor === c.id ? 'config-color--active' : ''}`}
                    style={{ background: c.hex }}
                    onClick={() => update('baseColor', c.id)}
                    title={c.name}
                    data-hover
                  />
                ))}
              </div>
            </div>

            {/* Accent */}
            <div className="config-group">
              <label className="config-label">Acento ribbon</label>
              <div className="config-colors">
                {ACCENTS.map(a => (
                  <button
                    key={a.id}
                    className={`config-color ${config.accent === a.id ? 'config-color--active' : ''}`}
                    style={{ background: a.hex }}
                    onClick={() => update('accent', a.id)}
                    title={a.name}
                    data-hover
                  />
                ))}
              </div>
            </div>

            {/* Personalización */}
            <div className="config-group">
              <label className="config-label">Personalización</label>
              <div className="config-inputs">
                <div className="config-input-wrap">
                  <input
                    type="text"
                    placeholder="Nombre (máx 12)"
                    maxLength={12}
                    value={config.name}
                    onChange={e => update('name', e.target.value)}
                    className="config-input"
                  />
                  <span className="config-count">{config.name.length}/12</span>
                </div>
                <div className="config-input-wrap">
                  <input
                    type="text"
                    placeholder="Número (00–99)"
                    maxLength={2}
                    value={config.number}
                    onChange={e => update('number', e.target.value.replace(/\D/g, ''))}
                    className="config-input"
                  />
                </div>
                <div className="config-input-wrap">
                  <input
                    type="text"
                    placeholder="Frase corta (máx 18)"
                    maxLength={18}
                    value={config.phrase}
                    onChange={e => update('phrase', e.target.value)}
                    className="config-input"
                  />
                  <span className="config-count">{config.phrase.length}/18</span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <button
              className={`btn btn-primary config-add ${added ? 'config-add--added' : ''}`}
              onClick={handleAdd}
              data-hover
            >
              {added ? '✓ Agregado al carrito' : 'Agregar al carrito'}
            </button>

            {/* Micro confetti on add */}
            {added && (
              <div className="config-confetti">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className="config-confetti-particle"
                    style={{
                      '--x': `${Math.random() * 200 - 100}px`,
                      '--y': `${-Math.random() * 120 - 40}px`,
                      '--r': `${Math.random() * 360}deg`,
                      '--delay': `${i * 0.05}s`,
                      background: ['#F5C518', '#2563EB', '#DC2626', '#1B8A4A'][i % 4],
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .config {
          background: linear-gradient(180deg, #F5F5F7 0%, #FFFFFF 100%);
        }
        .config-header {
          text-align: center;
          margin-bottom: var(--space-3xl);
        }
        .config-header .section-subtitle {
          margin-left: auto;
          margin-right: auto;
        }
        .config-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-3xl);
          align-items: start;
        }
        .config-preview {
          position: sticky;
          top: calc(var(--header-height) + var(--space-xl));
        }
        .config-3d {
          background: radial-gradient(circle, rgba(27, 138, 74, 0.06) 0%, transparent 70%);
          border-radius: var(--radius-xl);
          border: 1px solid rgba(0,0,0,0.08);
          overflow: hidden;
          margin-bottom: var(--space-lg);
        }
        .config-price-display {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          padding: var(--space-md) var(--space-lg);
          background: var(--bg-card);
          border-radius: var(--radius-md);
          border: 1px solid rgba(0,0,0,0.08);
        }
        .config-price-label {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 500;
        }
        .config-price-value {
          font-family: var(--font-heading);
          font-size: 1.8rem;
          font-weight: 800;
          background: linear-gradient(90deg, var(--yellow), var(--yellow-warm));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .config-panel {
          display: flex;
          flex-direction: column;
          gap: var(--space-xl);
        }
        .config-group {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }
        .config-label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .config-chips {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-sm);
        }
        .config-chip {
          padding: 10px 18px;
          border-radius: var(--radius-full);
          background: #E8E8ED;
          color: var(--text-secondary);
          font-size: 0.85rem;
          font-weight: 500;
          border: 1px solid rgba(0,0,0,0.08);
          transition: all 0.3s;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .config-chip:hover {
          border-color: rgba(255,255,255,0.15);
          color: var(--white);
        }
        .config-chip--active {
          background: var(--green);
          color: var(--white);
          border-color: var(--green);
        }
        .config-badge {
          font-size: 0.65rem;
          padding: 2px 6px;
          border-radius: var(--radius-full);
          background: var(--yellow);
          color: #111113;
          font-weight: 700;
          text-transform: uppercase;
        }
        .config-colors {
          display: flex;
          gap: var(--space-sm);
        }
        .config-color {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 3px solid transparent;
          transition: all 0.3s;
          cursor: pointer;
        }
        .config-color:hover {
          transform: scale(1.15);
        }
        .config-color--active {
          border-color: var(--white);
          box-shadow: 0 0 16px rgba(255,255,255,0.2);
          transform: scale(1.1);
        }
        .config-inputs {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }
        .config-input-wrap {
          position: relative;
        }
        .config-input {
          width: 100%;
          padding: 12px 16px;
          background: #E8E8ED;
          border: 1px solid rgba(0,0,0,0.1);
          border-radius: var(--radius-md);
          color: var(--white);
          font-family: var(--font-body);
          font-size: 0.9rem;
          outline: none;
          transition: border-color 0.3s;
        }
        .config-input:focus {
          border-color: var(--green);
        }
        .config-input::placeholder {
          color: var(--text-muted);
        }
        .config-count {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 0.7rem;
          color: var(--text-muted);
        }
        .config-add {
          width: 100%;
          padding: 16px;
          font-size: 1rem;
          position: relative;
          overflow: hidden;
        }
        .config-add--added {
          background: var(--green) !important;
          animation: bounceAdd 0.5s var(--ease-out-back);
        }
        @keyframes bounceAdd {
          0% { transform: scale(1); }
          30% { transform: scale(0.95); }
          60% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        .config-confetti {
          position: relative;
          height: 0;
          display: flex;
          justify-content: center;
          pointer-events: none;
        }
        .config-confetti-particle {
          position: absolute;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          top: -20px;
          animation: confettiFloat 1.2s var(--ease-out-expo) forwards;
          animation-delay: var(--delay);
        }
        @keyframes confettiFloat {
          0% { transform: translate(0, 0) rotate(0deg); opacity: 1; }
          100% { transform: translate(var(--x), var(--y)) rotate(var(--r)); opacity: 0; }
        }

        @media (max-width: 900px) {
          .config-layout {
            grid-template-columns: 1fr;
          }
          .config-preview {
            position: relative;
            top: 0;
          }
          .config-3d {
            max-width: 350px;
            margin: 0 auto var(--space-lg);
          }
        }
      `}</style>
    </section>
  );
}
