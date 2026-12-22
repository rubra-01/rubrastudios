import { useEffect } from 'react';
import { SERVICES } from '../lib/data.js';
import Reveal from '../components/Reveal.jsx';
import BorderGlow from '../components/BorderGlow.jsx';
import '../components/BorderGlow.css';
import SoftAurora from '../components/SoftAurora.jsx';
import '../components/SoftAurora.css';
import GhostFibers from '../components/GhostFibers.jsx';
import '../components/GhostFibers.css';
import Topography from '../components/Topography.jsx';
import '../components/Topography.css';
import LaserCTA from '../components/LaserCTA.jsx';

const icons = {
  globe: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18"/></svg>,
  pen: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/></svg>,
  film: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M17 4v16M2 9h5M2 15h5M17 9h5M17 15h5"/></svg>,
  cube: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2l9 5v10l-9 5-9-5V7l9-5z"/><path d="M12 22V12M3 7l9 5 9-5"/></svg>,
  share: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>,
  megaphone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 11l14-5v12L3 13v-2z"/><path d="M7 13v5a2 2 0 004 0v-3"/><path d="M19 8a4 4 0 010 8"/></svg>,
};

const process = [
  { n: '01', t: 'Discover', d: 'A call or a form — we learn what you\'re making, who it\'s for, and what done looks like.' },
  { n: '02', t: 'Design', d: 'Moodboards, wireframes, motion tests. You see direction early, not at the end.' },
  { n: '03', t: 'Build', d: 'Weekly updates with real progress. Code, renders, edits — the actual thing, not reports.' },
  { n: '04', t: 'Launch & beyond', d: 'We ship it, hand over everything, and stay reachable for whatever comes next.' },
];

export default function Services({ onStartProject }) {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  useEffect(() => {
    if (window.location.hash) {
      setTimeout(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 300);
    }
  }, []);

  return (
    <>
      <section className="section page-hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <GhostFibers
            glowColor="#ff1f1f"
            lineColor="#ffd9a8"
            secondaryColor="#8c1d1d"
            layers={3}
            twist={0.9}
            threads={isMobile ? 48 : 72}
            fiberStyle="dashes"
            depthOfField={0.85}
            hoverEffect="focus"
            intro
            mouseInteraction
            rotation={8}
            speed={0.7}
            flow={0.9}
            particles={isMobile ? 0.4 : 0.9}
            sparkle={isMobile ? 0.4 : 1}
            dpr={1}
          />
        </div>
        <div className="container center" style={{ position: 'relative', zIndex: 1 }}>
          <Reveal>
            <span className="eyebrow" style={{ justifyContent: 'center' }}>Services</span>
            <h1 className="h-display" style={{ marginTop: 16 }}>Everything a brand<br /><span className="serif-i" style={{ color: 'var(--brand)' }}>needs to exist.</span></h1>
            <p className="lede">Pick a craft or combine them — most of our best work lives at the intersections.</p>
          </Reveal>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 0, position: 'relative', overflow: 'visible' }}>
        <div className="services-topo-bg" style={{ position: 'absolute', top: '-180px', bottom: 0, left: 0, right: 0 }}>
          <Topography
            color="#ff4f4f"
            lineCount={isMobile ? 14 : 22}
            lineWidth={1.2}
            elevation={1}
            foreground={0.2}
            tilt={32}
            speed={0.25}
            direction="forward"
            glow={0.6}
            depthOfField={0.4}
            fog={0.35}
            hoverEffect="lift"
            clickEffect="pulse"
            dpr={isMobile ? 1 : 1.5}
          />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1, display: 'grid', gap: 40 }}>
          {SERVICES.map((s, si) => (
            <Reveal key={s.id} id={s.id}>
              <div className="svc-row">
                <div>
                  <div className="svc-icon" style={{ marginBottom: 16 }}>{icons[s.icon]}</div>
                  <h2 style={{ fontSize: 'clamp(1.4rem,2.4vw,2rem)' }}>{s.title}</h2>
                  <p style={{ color: 'var(--ink-soft)', fontSize: 14.5, marginTop: 10 }}>{s.blurb}</p>
                </div>
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
                    {s.subs.map(sub => (
                      <button key={sub} className="sub-chip" style={{ cursor: 'default' }} onClick={onStartProject}>{sub}</button>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* process */}
      <section className="section aurora-band" style={{ background: 'var(--bg-soft)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <SoftAurora speed={0.45} scale={1.3} brightness={1.1} color1="#2b0503" color2="#0d0000" bandHeight={0.7} bandSpread={1.5} spectrum={0.7} opacity={0.85} />
        <div className="container">
          <Reveal className="center">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>How we work</span>
            <h2 className="h-section" style={{ marginTop: 14 }}>A process that feels <span className="serif-i" style={{ color: 'var(--brand)' }}>effortless.</span></h2>
          </Reveal>
          <div className="grid-2 process-grid mt-8">
            {process.map((p, i) => (
              <Reveal key={p.n} delay={i * 80}>
                <BorderGlow edgeSensitivity={30} glowColor="350 85 60" backgroundColor="rgba(12,12,12,0.55)" borderRadius={20} glowRadius={34} glowIntensity={0.7} coneSpread={25} colors={['#ff1f1f', '#ff4d3d', '#ff7a5c']} fillOpacity={0.4}>
                  <div style={{ padding: '26px 24px' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--brand)' }}>{p.n}</div>
                    <h3 style={{ fontSize: 17, margin: '8px 0 6px' }}>{p.t}</h3>
                    <p style={{ fontSize: 13.5, color: 'var(--ink-soft)' }}>{p.d}</p>
                  </div>
                </BorderGlow>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <LaserCTA
        eyebrow="Ready when you are"
        title={<>Tell us what you <span className="serif-i" style={{ color: 'var(--brand)' }}>need.</span></>}
        sub="One craft or five — the survey takes two minutes and we reply within 48 hours."
        height={360}
      >
        <button className="btn btn-red" onClick={onStartProject}>Start a project</button>
      </LaserCTA>
    </>
  );
}
