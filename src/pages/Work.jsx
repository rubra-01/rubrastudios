import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import LaserFlow from '../components/LaserFlow.jsx';
import '../components/LaserFlow.css';
import DriftWall from '../components/DriftWall.jsx';
import '../components/DriftWall.css';
import BorderGlow from '../components/BorderGlow.jsx';
import '../components/BorderGlow.css';
import Reveal from '../components/Reveal.jsx';
import Heatwave from '../components/Heatwave.jsx';
import '../components/Heatwave.css';
import { WORKS_SEED, WORK_CATEGORIES } from '../lib/data.js';
import { db } from '../lib/supabase.js';

const U = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`;
const wallItems = [
  { image: '/assets/redflixss.png', title: 'Redflix' },
  { image: '/assets/worklink-icon.png', title: 'WorkLink' },
  { image: U('photo-1555041469-a586c61ea9bc'), title: 'Web' },
  { image: U('photo-1460925895917-afdab827c52f'), title: 'Web' },
  { image: U('photo-1487958449943-2429e8be8625'), title: 'Web' },
  { image: U('photo-1611974789855-9c2a0a7236a3'), title: 'Web' },
  { image: U('photo-1517836357463-d25dfeac3438'), title: 'Film' },
  { image: U('photo-1506905925346-21bda4d32df4'), title: 'Doc' },
  { image: U('photo-1519501025264-65ba15a82390'), title: 'Edit' },
  { image: U('photo-1500382017468-9049fed747ef'), title: 'Ad' },
  { image: U('photo-1566073771259-6a8506099945'), title: 'Brand' },
  { image: U('photo-1596040033229-a9821ebd058d'), title: 'Design' },
  { image: U('photo-1561070791-2526d30994b5'), title: 'Type' },
  { image: U('photo-1495474472287-4d71bcdd2085'), title: 'Print' },
  { image: U('photo-1541961017774-22349e4a1262'), title: 'Art' },
  { image: U('photo-1523170335258-f5ed11844a49'), title: '3D' },
  { image: U('photo-1496442226666-8d4d0e62e6e9'), title: '3D' },
  { image: U('photo-1544367567-0f2fcb009e0b'), title: 'Social' },
  { image: U('photo-1504674900247-0877df9cc836'), title: 'Social' },
  { image: U('photo-1556910103-1c02745aae4d'), title: 'App' },
  { image: U('photo-1486312338219-ce68d2c6f44d'), title: 'App' },
];

const wallItemsMobile = wallItems.map(it => ({
  ...it,
  image: it.image.replace('w=600', 'w=400'),
}));

const Star = () => <svg viewBox="0 0 24 24" style={{ width: 14, height: 14, fill: 'currentColor' }}><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z"/></svg>;

export default function Work() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const [filter, setFilter] = useState('All');
  const [extraWorks, setExtraWorks] = useState([]);
  const beamCardRef = useRef(null);

  useEffect(() => {
    db.fetchWorks().then(rows => {
      if (rows?.length) setExtraWorks(rows);
    });
  }, []);

  const allWorks = useMemo(() => {
    const merged = [...WORKS_SEED, ...extraWorks];
    const seen = new Set();
    return merged.filter(w => (seen.has(w.id) ? false : (seen.add(w.id), true)));
  }, [extraWorks]);

  const visible = filter === 'All' ? allWorks : allWorks.filter(w => w.category === filter);
  const sorted = useMemo(() => {
    const order = ['Web Development', 'Apps', 'Video Editing', 'Graphic Design', '3D & Art', 'Social Media'];
    return [...visible].sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
  }, [visible]);

  return (
    <>
      {/* hero with drift wall */}
      <section className="work-hero">
        <DriftWall
          items={isMobile ? wallItemsMobile : wallItems}
          columns={isMobile ? 4 : 5}
          maxCopies={isMobile ? 2 : undefined}
          tileWidth={190}
          tileHeight={126}
          gap={16}
          tilt={14}
          turn={-12}
          perspective={1100}
          depth={140}
          speed={30}
          direction="up"
          variance={0.5}
          parallax={0.55}
          lift={60}
          fade={0.28}
          dim={0.5}
          overlayColor="#000000"
        />
        <div className="work-hero-fade" aria-hidden="true" />
        <div className="work-hero-inner container">
          <span className="eyebrow" style={{ color: '#ffb4a8' }}>Portfolio</span>
          <h1>Work that<br /><span className="serif-i">works.</span></h1>
          <p style={{ color: 'rgba(255,255,255,.75)', maxWidth: '52ch', marginTop: 16, fontSize: 16 }}>
            Every project below shipped by the Rubra team — our own products first, then client work across every craft.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 'clamp(48px,6vw,80px)' }}>
        <div className="container">
          <div className="filter-bar">
            {WORK_CATEGORIES.map(c => (
              <button key={c} className={`filter-btn ${filter === c ? 'active' : ''}`} onClick={() => setFilter(c)}>{c}</button>
            ))}
          </div>

          <div className="work-grid">
            {sorted.map((w, i) => (
              <Reveal key={w.id} delay={(i % 3) * 70}>
                <BorderGlow
                  edgeSensitivity={28}
                  glowColor="15 85 65"
                  backgroundColor="rgba(12,12,12,0.55)"
                  borderRadius={20}
                  glowRadius={34}
                  glowIntensity={0.7}
                  coneSpread={25}
                  colors={['#ff1f1f', '#ff4d3d', '#ff7a5c']}
                  fillOpacity={0.35}
                  className="work-card card-hover"
                >
                  <div className="work-thumb">
                    <span className="tag">{w.category}</span>
                    <img src={w.image} alt={w.title} loading="lazy" onError={e => { e.currentTarget.style.display = 'none'; }} />
                  </div>
                  <div className="work-body">
                    <h3>{w.title}</h3>
                    <p>{w.description ?? w.desc}</p>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {(w.tags || []).map(t => <span key={t} className="chip" style={{ fontSize: 11.5 }}>{t}</span>)}
                    </div>
                    <div className="work-meta">
                      <span style={{ fontSize: 12.5, color: 'var(--ink-faint)' }}>{w.year}</span>
                      {w.link && w.link !== '#' ? (
                        <a className="work-link" href={w.link} target={w.external ? '_blank' : undefined} rel={w.external ? 'noreferrer' : undefined}>
                          {w.external ? 'Visit live ↗' : 'Open ↗'}
                        </a>
                      ) : (
                        <span className="work-link" style={{ color: 'var(--ink-faint)' }}>Case study coming</span>
                      )}
                    </div>
                  </div>
                </BorderGlow>
              </Reveal>
            ))}
          </div>

          <Reveal className="center mt-8">
            <p style={{ color: 'var(--ink-faint)', fontSize: 14 }}>Want your project in this grid? <Link to="/contact" style={{ color: 'var(--brand)', fontWeight: 600 }}>Let's talk →</Link></p>
          </Reveal>
        </div>
      </section>

      {/* laser beam CTA */}
      <section className="section-tight" style={{ background: 'var(--bg-soft)', borderTop: '1px solid var(--line)' }}>
        <div className="container">
          <Reveal className="center">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>Your turn</span>
            <h2 className="h-section" style={{ marginTop: 14 }}>This could be <span className="serif-i" style={{ color: 'var(--brand)' }}>your project.</span></h2>
          </Reveal>
          <Reveal className="mt-8">
            <div style={{ position: 'relative', height: 380, borderRadius: 28, overflow: 'hidden', background: 'linear-gradient(160deg,#000000,#0a0a0a)' }}>
              <LaserFlow
                surfaceRef={beamCardRef}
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
                ref={beamCardRef}
                style={{
                  position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)',
                  width: 'min(560px, 86%)', borderRadius: 20, padding: 'clamp(26px,4vw,44px)',
                  background: 'rgba(255,255,255,.07)', border: '1px solid rgba(255,255,255,.14)',
                  backdropFilter: 'blur(10px)', textAlign: 'center',
                }}
              >
                <h3 style={{ color: '#fff', fontSize: 'clamp(1.4rem,3vw,2rem)' }}>Have something in mind?</h3>
                <p style={{ color: 'rgba(255,255,255,.7)', fontSize: 14.5, margin: '10px auto 22px', maxWidth: '42ch' }}>
                  Websites, brands, films, apps — tell us what you're imagining and we'll light the way.
                </p>
                <Link className="btn btn-red" to="/contact">Start a project</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* testimonials strip */}
      <section className="section-tight" style={{ background: 'var(--bg-deep)', color: '#fff', position: 'relative', overflow: 'hidden' }}>
        <div className="dot-grid-light" style={{ position: 'absolute', inset: 0, opacity: .4 }} />
        <div style={{ position: 'absolute', inset: 0, opacity: 0.55 }}>
          <Heatwave
            colors={['#ff0000', '#ff4d3d', '#8c3c3c', '#f28c8c', '#ffd9d9']}
            source="bottom"
            spacing={1.1}
            spread={1}
            heat={0.8}
            fill={0.2}
            haze={0.25}
            shimmer={0.5}
            speed={0.6}
            grain={0.15}
            fade={0.3}
            mouseInteraction
            clickWave
            intro
          />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <Reveal className="center">
            <h2 className="h-section" style={{ color: '#fff' }}>Clients say it better.</h2>
          </Reveal>
          <div className="t-grid mt-8">
            {[
              ['Rahul Verma', 'Founder, Kaagaz & Co.', 'The rebuild finally looks like the brand we meant to build.', '#ff4d3d', 'RV'],
              ['Imran Sheikh', 'CEO, Pulse CRM', 'The dashboard they shipped is the first software our team actually enjoys using.', '#ff1f1f', 'IS'],
              ['Daniel D\'Souza', 'Founder, Halcyon Hotels', 'Guests literally photograph our signage now.', '#c81e12', 'DD'],
            ].map(([n, r, t, c, i], k) => (
              <Reveal key={n} delay={k * 80}>
                <div style={{ padding: '26px', borderRadius: 20, background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.1)', height: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div style={{ color: '#ff1f1f', display: 'flex', gap: 3 }}>{[...Array(5)].map((_, j) => <Star key={j} />)}</div>
                  <p style={{ color: 'rgba(255,255,255,.8)', fontSize: 14.5, flex: 1 }}>“{t}”</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                    <div style={{ width: 38, height: 38, borderRadius: '50%', background: c, display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: 13, fontFamily: 'var(--font-display)' }}>{i}</div>
                    <div><strong style={{ fontSize: 13.5 }}>{n}</strong><div style={{ fontSize: 12, color: 'rgba(255,255,255,.5)' }}>{r}</div></div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
