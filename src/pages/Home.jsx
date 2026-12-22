import { Link } from 'react-router-dom';
import LightPillar from '../components/LightPillar.jsx';
import '../components/LightPillar.css';
import NeonGlyphs from '../components/NeonGlyphs.jsx';
import '../components/NeonGlyphs.css';
import BorderGlow from '../components/BorderGlow.jsx';
import '../components/BorderGlow.css';
import Reveal from '../components/Reveal.jsx';
import ParticleRays from '../components/ParticleRays.jsx';
import '../components/ParticleRays.css';
import LaserCTA from '../components/LaserCTA.jsx';
import Heatwave from '../components/Heatwave.jsx';
import '../components/Heatwave.css';
import AeroShards from '../components/AeroShards.jsx';
import '../components/AeroShards.css';
import { SERVICES, WORKS_SEED, TESTIMONIALS } from '../lib/data.js';

const icons = {
  globe: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18"/></svg>,
  pen: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/></svg>,
  film: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M17 4v16M2 9h5M2 15h5M17 9h5M17 15h5"/></svg>,
  cube: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2l9 5v10l-9 5-9-5V7l9-5z"/><path d="M12 22V12M3 7l9 5 9-5"/></svg>,
  share: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>,
  megaphone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 11l14-5v12L3 13v-2z"/><path d="M7 13v5a2 2 0 004 0v-3"/><path d="M19 8a4 4 0 010 8"/></svg>,
};

const Star = () => <svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z"/></svg>;

export default function Home({ onStartProject }) {
  const featured = WORKS_SEED.filter(w => w.featured);
  const redflix = WORKS_SEED.find(w => w.id === 'redflix');
  const worklink = WORKS_SEED.find(w => w.id === 'worklink');

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="hero-blob hero-blob-a" />
        <div className="hero-blob hero-blob-b" />
        <div className="dot-grid" style={{ position: 'absolute', inset: 0, opacity: .6, zIndex: 0 }} />
        <div className="pillar-stage">
          <LightPillar
            topColor="#ff2a1a"
            bottomColor="#2f6bff"
            intensity={0.8}
            glowAmount={0.002}
            bloom={0.55}
            pillarWidth={3.4}
            pillarHeight={0.44}
            pillarRotation={28}
            rotationSpeed={0.28}
            interactive
            clickPulse
            intro
            quality="high"
            mixBlendMode="screen"
          />
        </div>
        <div className="container hero-copy">
          <img className="hero-logo-mobile" src="/assets/rubra-logo-white.png" alt="Rubra Studios" width={612} height={408} fetchPriority="high" onLoad={e => e.currentTarget.classList.add('loaded')} />
          <Reveal delay={90}>
            <h1>
              We build the <span className="serif-i">internet's</span> favorite things.
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="lede">
              Rubra is a creative studio crafting websites, brands, films and digital products —
              designed with obsession, shipped with pride, to clients worldwide.
            </p>
          </Reveal>
          <Reveal delay={260} className="hero-ctas">
            <button className="btn btn-red" onClick={onStartProject}>Start a project</button>
            <Link to="/work" className="btn btn-ghost">See our work</Link>
          </Reveal>
        </div>
        <img className="hero-logo hero-logo-home" src="/assets/rubra-logo-white.png" alt="Rubra Studios" width={612} height={408} fetchPriority="high" onLoad={e => e.currentTarget.classList.add('loaded')} />
      </section>

      {/* ============ SERVICES ============ */}
      <section className="section" style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <AeroShards
            shardColor="#4d00ff"
            accentColor="#ff0000"
            placement="full"
            material="glass"
            markers="none"
            count={window.innerWidth < 768 ? 100 : 200}
            shardSize={0.9}
            depthOfField={0.2}
            vignette={0.25}
            glow={0.15}
            dpr={1}
            mouseInteraction={false}
            pulseOnClick={false}
            holdToGather={false}
            intro={false}
            onError={err => console.error('[AeroShards services]', err)}
          />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <Reveal className="center">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>What we do</span>
            <h2 className="h-section" style={{ marginTop: 14 }}>One studio. <span className="serif-i" style={{ color: 'var(--brand)' }}>Every craft.</span></h2>
            <p className="lede">From first sketch to final deploy — design, code, motion and everything between.</p>
          </Reveal>
          <div className="svc-grid mt-8">
            {SERVICES.map((s, i) => (
              <Reveal key={s.id} delay={i * 60}>
                <BorderGlow
                  edgeSensitivity={30}
                  glowColor="350 90 60"
                  backgroundColor="transparent"
                  interactive={false}
                  borderRadius={22}
                  glowRadius={36}
                  glowIntensity={0.8}
                  coneSpread={25}
                  colors={['#ff1f1f', '#ff4d3d', '#ff7a5c']}
                  fillOpacity={0.4}
                  className="card-hover border-glow-card--clear"
                  style={{ height: '100%' }}
                >
                  <div className="svc-card">
                    <div className="svc-icon">{icons[s.icon]}</div>
                    <h3>{s.title}</h3>
                    <p>{s.blurb}</p>
                    <div className="svc-tags">
                      {s.subs.slice(0, 4).map(t => <span key={t} className="chip">{t}</span>)}
                    </div>
                  </div>
                </BorderGlow>
              </Reveal>
            ))}
          </div>
          <Reveal className="center mt-8">
            <Link to="/services" className="btn btn-ghost">Explore all services</Link>
          </Reveal>
        </div>
      </section>

      {/* ============ OUR PRODUCTS ============ */}
      <section className="section" style={{ background: 'var(--bg-soft)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.9 }}>
          <ParticleRays color="#ff1f1f" particleColor="#ff9270" spread={1.1} length={1} intensity={0.85} particleCount={3000} particleSize={0.9} sparkle={0.8} rippleStrength={0.8} intro />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <Reveal className="center">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>Our own products</span>
            <h2 className="h-section" style={{ marginTop: 14 }}>We build <span className="serif-i" style={{ color: 'var(--brand)' }}>real products.</span></h2>
            <p className="lede">Rubra isn't just a studio — we ship our own software. Real users, real servers, real problems solved.</p>
          </Reveal>
          <div className="prod-grid mt-8">
            <Reveal>
              <BorderGlow edgeSensitivity={30} glowColor="350 90 60" backgroundColor="rgba(12,12,12,0.55)" borderRadius={24} glowRadius={40} glowIntensity={0.8} coneSpread={25} colors={['#ff1f1f', '#ff4d3d', '#ff7a5c']} fillOpacity={0.4} className="card-hover" style={{ height: '100%' }}>
                <div className="prod-card">
                  <div className="prod-head">
                    <img src="/assets/ChatGPT_Image_Aug_12__2026__10_30_34_PM-removebg-preview.png" alt="Redflix" />
                    <div>
                      <h3>Redflix</h3>
                      <span className="chip" style={{ fontSize: 11 }}>Streaming platform · Live</span>
                    </div>
                  </div>
                  <p>A free streaming hub for movies and TV — TMDB-powered catalog, instant playback and a cinematic dark UI. Designed, built and operated end-to-end by Rubra.</p>
                  <div className="svc-tags">{['React', 'Streaming', 'TMDB API', 'PWA'].map(t => <span key={t} className="chip">{t}</span>)}</div>
                  <a className="btn btn-red" style={{ marginTop: 'auto', alignSelf: 'flex-start' }} href="https://redflix.rubrastudios.site" target="_blank" rel="noreferrer">Watch Redflix ↗</a>
                </div>
              </BorderGlow>
            </Reveal>
            <Reveal delay={100}>
              <BorderGlow edgeSensitivity={30} glowColor="70 120 255" backgroundColor="rgba(12,12,12,0.55)" borderRadius={24} glowRadius={40} glowIntensity={0.8} coneSpread={25} colors={['#3d8bff', '#5aa2ff', '#7c5cff']} fillOpacity={0.4} className="card-hover" style={{ height: '100%' }}>
                <div className="prod-card">
                  <div className="prod-head">
                    <img src="/assets/worklink-icon.png" alt="WorkLink" />
                    <div>
                      <h3>WorkLink</h3>
                      <span className="chip" style={{ fontSize: 11 }}>Work platform · Kashmir → India</span>
                    </div>
                  </div>
                  <p>The answer to "who can I hire near me?" — daily-wage workers and skilled tradespeople showcase their skills and location; employers post jobs and hire directly, no middlemen.</p>
                  <div className="svc-tags">{['For workers', 'For employers', 'No middlemen', 'Local first'].map(t => <span key={t} className="chip">{t}</span>)}</div>
                  <Link className="btn btn-primary" style={{ marginTop: 'auto', alignSelf: 'flex-start' }} to="/worklink">Open WorkLink</Link>
                </div>
              </BorderGlow>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ FEATURED WORK ============ */}
      <section className="section" style={{ background: 'var(--bg-soft)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <Reveal className="center">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>Selected work</span>
            <h2 className="h-section" style={{ marginTop: 14 }}>Things we're <span className="serif-i" style={{ color: 'var(--brand)' }}>proud of.</span></h2>
          </Reveal>

          {/* Redflix showcase */}
          <Reveal className="showcase mt-8">
            <img
              src="/assets/redflixss.png"
              alt="Redflix streaming app"
              style={{ width: '100%', maxWidth: 380, margin: '0 auto', borderRadius: 26, border: '1px solid var(--line)', boxShadow: 'var(--shadow-lg, 0 30px 80px rgba(0,0,0,.5))', display: 'block' }}
            />
            <div>
              <span className="chip">Web Development · Live product</span>
              <h3 className="h-section mt-4">{redflix.title}</h3>
              <p className="lede mt-4">{redflix.desc}</p>
              <div className="mt-6" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {redflix.tags.map(t => <span key={t} className="chip">{t}</span>)}
              </div>
              <div className="mt-8" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a className="btn btn-red" href={redflix.link} target="_blank" rel="noreferrer">Visit Redflix ↗</a>
                <Link className="btn btn-ghost" to="/work">More work</Link>
              </div>
            </div>
          </Reveal>

          {/* WorkLink panel */}
          <Reveal className="mt-8">
            <div className="worklink-panel">
              <div style={{ display: 'flex', gap: 26, alignItems: 'center', flexWrap: 'wrap' }}>
                <img src="/assets/worklink-icon.png" alt="WorkLink" className="wl-icon" />
                <div style={{ flex: 1, minWidth: 260 }}>
                  <span className="chip" style={{ background: 'rgba(255,255,255,.14)', borderColor: 'rgba(255,255,255,.25)', color: '#fff' }}>App · Live product</span>
                  <h3>{worklink.title} — work, linked.</h3>
                  <p>{worklink.desc}</p>
                  <div className="mt-6" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <Link className="btn btn-light" to="/worklink">Open WorkLink</Link>
                    <Link className="btn btn-light" to="/work">View case</Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ ABOUT TEASER ============ */}
      <section className="section aurora-band">
        <div style={{ position: 'absolute', inset: 0, opacity: 0.85 }}>
          <NeonGlyphs
            colors={["#ff0000", "#ea6f6f", "#796ff7", "#d35151", "#f05a5a"]}
            cellSize={16}
            depth={12}
            tilt={25}
            turn={0}
            perspective={60}
            sway={0.5}
            density={0.1}
            speed={0.15}
            trails={0.25}
            glow={0.75}
            scramble={0.5}
            fade={0.75}
            aberration={0.5}
            dpr={1}
            mouseInteraction
            burstOnClick
          />
        </div>
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <Reveal>
              <span className="eyebrow">The CEO</span>
              <h2 className="h-section mt-4">Areeb Altaf Dar.<br /><span className="serif-i" style={{ color: 'var(--brand)' }}>CEO, Rubra.</span></h2>
              <p className="lede mt-6">
                Areeb Altaf Dar is the founder and CEO of Rubra — the person behind the studio's
                design, engineering and products. By day he ships client work; on the side he builds
                Rubra's own products like Redflix and WorkLink. He's known for obsessing over the
                last 2% everyone else skips.
              </p>
              <p className="lede mt-4">
                Under his leadership Rubra runs a senior team of developers, designers, video editors
                and 3D artists — small on purpose, so every project gets founder-level attention.
              </p>
              <div className="mt-8" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/about" className="btn btn-primary">About Rubra</Link>
                <Link to="/work-with-us" className="btn btn-ghost">Work with us</Link>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <BorderGlow
                edgeSensitivity={30} glowColor="20 90 70" backgroundColor="rgba(12,12,12,0.55)"
                borderRadius={26} glowRadius={40} glowIntensity={0.9} coneSpread={25}
                colors={['#ff1f1f', '#ff4d3d', '#ff7a5c']} fillOpacity={0.45}
              >
                <div style={{ padding: 'clamp(24px,4vw,40px)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
                    {[['Senior', 'Developers, designers & editors'], ['Worldwide', 'Clients across every timezone'], ['Remote', 'Async-friendly, real overlap hours'], ['In-house', 'Redflix & WorkLink are ours']].map(([n, l]) => (
                      <div key={l} style={{ padding: '16px 18px', borderRadius: 14, background: 'var(--bg)', border: '1px solid var(--line)', minWidth: 0 }}>
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(18px, 2.4vw, 26px)', fontWeight: 700, color: 'var(--brand)', lineHeight: 1.1, whiteSpace: 'nowrap' }}>{n}</div>
                        <div style={{ fontSize: 12.5, color: 'var(--ink-faint)', marginTop: 6, lineHeight: 1.45, overflowWrap: 'break-word' }}>{l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </BorderGlow>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="section" style={{ background: 'var(--bg-soft)', borderTop: '1px solid var(--line)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.9 }}>
          <Heatwave
            colors={['#ff0000', '#ff4d3d', '#8c3c3c', '#f28c8c', '#ffd9d9']}
            source="bottom"
            spacing={1}
            spread={1}
            stretch={1}
            heat={0.95}
            fill={0.25}
            haze={0.3}
            shimmer={0.6}
            speed={0.7}
            grain={0.2}
            fade={0.25}
            mouseInteraction
            clickWave
            intro
          />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <Reveal className="center">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>Kind words</span>
            <h2 className="h-section" style={{ marginTop: 14 }}>Clients who came back.</h2>
          </Reveal>
          <div className="t-grid mt-8">
            {TESTIMONIALS.slice(0, 3).map((t, i) => (
              <Reveal key={t.name} delay={i * 80}>
                <BorderGlow
                  edgeSensitivity={30} glowColor="30 80 70" backgroundColor="rgba(12,12,12,0.55)"
                  borderRadius={22} glowRadius={36} glowIntensity={0.75} coneSpread={25}
                  colors={['#ff1f1f', '#ff4d3d', '#ff7a5c']} fillOpacity={0.4}
                  className="card-hover" style={{ height: '100%' }}
                >
                  <div className="t-card">
                    <div className="t-stars">{[...Array(5)].map((_, j) => <Star key={j} />)}</div>
                    <blockquote>“{t.text}”</blockquote>
                    <div className="t-person">
                      <div className="t-avatar" style={{ background: t.color }}>{t.initials}</div>
                      <div><strong>{t.name}</strong><span>{t.role}</span></div>
                    </div>
                  </div>
                </BorderGlow>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <LaserCTA
        eyebrow="Your turn"
        title={<>Got something <span className="serif-i" style={{ color: 'var(--brand)' }}>worth building?</span></>}
        sub="Tell us what you have in mind — we reply within 48 hours."
        height={400}
      >
        <div className="hero-ctas" style={{ justifyContent: 'center' }}>
          <button className="btn btn-red" onClick={onStartProject}>Start a project</button>
          <Link to="/contact" className="btn btn-light">Contact us</Link>
        </div>
      </LaserCTA>
    </>
  );
}
