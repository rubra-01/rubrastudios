import { useRef } from 'react';
import LaserFlow from './LaserFlow.jsx';
import '../components/LaserFlow.css';
import Reveal from './Reveal.jsx';

export default function LaserCTA({ eyebrow = 'Your turn', title, sub, children, height = 380 }) {
  const beamRef = useRef(null);
  return (
    <section className="section-tight" style={{ background: 'var(--bg-soft)', borderTop: '1px solid var(--line)', position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <Reveal className="center">
          <span className="eyebrow" style={{ justifyContent: 'center' }}>{eyebrow}</span>
          <h2 className="h-section" style={{ marginTop: 14 }}>{title}</h2>
          {sub && <p className="lede mt-4" style={{ marginLeft: 'auto', marginRight: 'auto' }}>{sub}</p>}
        </Reveal>
        <Reveal className="mt-8">
          <div style={{ position: 'relative', height, borderRadius: 28, overflow: 'hidden', background: 'linear-gradient(160deg,#000000,#0a0a0a)', border: '1px solid var(--line)' }}>
            <LaserFlow
              surfaceRef={beamRef}
              beamPosition={0.55}
              color="#ff1f1f"
              intensity={1.6}
              flare={1.4}
              spread={1.4}
              spill={1}
              fog={0.25}
              dust={1.4}
              revealRadius={200}
              revealOpacity={0.5}
            />
            <div
              ref={beamRef}
              style={{
                position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)',
                width: 'min(560px, 86%)', borderRadius: 20, padding: 'clamp(26px,4vw,44px)',
                background: 'rgba(255,255,255,.07)', border: '1px solid rgba(255,255,255,.14)',
                backdropFilter: 'blur(10px)', textAlign: 'center', color: '#fff',
              }}
            >
              {children}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
