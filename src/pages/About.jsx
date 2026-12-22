import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import BorderGlow from '../components/BorderGlow.jsx';
import '../components/BorderGlow.css';
import ParticleRays from '../components/ParticleRays.jsx';
import '../components/ParticleRays.css';
import NeonGlyphs from '../components/NeonGlyphs.jsx';
import '../components/NeonGlyphs.css';
import LaserCTA from '../components/LaserCTA.jsx';

const timeline = [
  { year: '2023', t: 'The beginning', d: 'Rubra starts as a one-person studio — first clients are local businesses needing logos, menus and menus that work.' },
  { year: '2024', t: 'Going digital', d: 'Web builds and video editing pick up. Redflix and WorkLink ship as our own products — we eat our own cooking.' },
  { year: '2025', t: 'The crafts merge', d: '3D, motion and social join the roster. The studio model clicks: small team, senior hands, full-stack output.' },
  { year: '2026', t: 'Rubra today', d: 'A tight-knit creative studio taking select projects worldwide — fully remote, still obsessed with the details.' },
];

const values = [
  ['Craft over churn', 'We\'d rather do ten projects brilliantly than fifty adequately.'],
  ['Honest timelines', 'If it takes three weeks, we say three weeks — then we hit it.'],
  ['Design is respect', 'Every kerning, frame and fade gets the same care, whether it\'s a logo or a landing page.'],
  ['Remote-first', 'Great work doesn\'t need a world-class postcode. We\'re proof.'],
];

export default function About() {
  return (
    <>
      <section className="section page-hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <ParticleRays color="#ff2a1a" particleColor="#ff9270" spread={1.05} length={1} originX={0.32} intensity={0.9} particleCount={3000} particleSize={0.9} sparkle={0.9} rippleStrength={0.9} intro introDuration={1.4} />
        </div>
        <div className="container about-hero" style={{ position: 'relative', zIndex: 1 }}>
          <Reveal>
            <span className="eyebrow">About Rubra</span>
            <h1 className="h-display" style={{ marginTop: 16 }}>
              A studio built on<br /><span className="serif-i" style={{ color: 'var(--brand)' }}>obsession.</span>
            </h1>
            <p className="lede mt-6">
              Rubra — from the Latin <em>rubra</em>, "red" — is a creative agency and product studio.
              We design brands, build websites and apps, cut films, model 3D worlds and run social channels
              for people who care about how things look and feel.
            </p>
            <p className="lede mt-4">
              Founded and led by <strong>Areeb Altaf Dar</strong> — with a fully remote,
              senior-only team shipping work for clients across India and beyond.
            </p>
            <div className="hero-ctas">
              <Link to="/work" className="btn btn-primary">See our work</Link>
              <a className="btn btn-ghost" href="https://areebaltaf.online" target="_blank" rel="noreferrer">areebaltaf.online ↗</a>
            </div>
          </Reveal>
          <Reveal delay={140}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100%' }}>
              <img src="/assets/rubra-logo-white.png" alt="Rubra" style={{ width: '100%', maxWidth: 380, objectFit: 'contain' }} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* CEO */}
      <section className="section-tight" style={{ background: 'var(--bg-soft)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.7 }}>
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
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <Reveal>
              <BorderGlow edgeSensitivity={30} glowColor="350 90 60" backgroundColor="rgba(12,12,12,0.55)" borderRadius={26} glowRadius={40} glowIntensity={0.8} coneSpread={25} colors={['#ff1f1f', '#ff4d3d', '#ff7a5c']} fillOpacity={0.4}>
                <div className="ceo-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 22 }}>
                    <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg,var(--brand),var(--rose))', display: 'grid', placeItems: 'center', color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22 }}>AD</div>
                    <div>
                      <h3 style={{ fontSize: 22 }}>Areeb Altaf Dar</h3>
                      <p style={{ color: 'var(--ink-faint)', fontSize: 13.5 }}>Founder & CEO · Remote-first</p>
                    </div>
                  </div>
                  <p style={{ color: 'var(--ink-soft)', fontSize: 15, lineHeight: 1.7 }}>
                    Areeb is a developer-founder who believes great software is mostly taste —
                    the thousand tiny decisions that make something feel inevitable.
                    He leads design and engineering at Rubra and personally reviews every project
                    before it ships. When he's not pushing pixels, he's hiking local trails
                    or testing yet another side project.
                  </p>
                  <div className="mt-6" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <a className="btn btn-ghost" href="https://areebaltaf.online" target="_blank" rel="noreferrer" style={{ padding: '10px 20px', fontSize: 13 }}>areebaltaf.online ↗</a>
                    <Link className="btn btn-primary" to="/work-with-us" style={{ padding: '10px 20px', fontSize: 13 }}>Join the team</Link>
                  </div>
                </div>
              </BorderGlow>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="h-section">What we<br /><span className="serif-i" style={{ color: 'var(--brand)' }}>believe.</span></h2>
              <div style={{ display: 'grid', gap: 20, marginTop: 26 }}>
                {values.map(([t, d]) => (
                  <div key={t} style={{ paddingLeft: 18, borderLeft: '2px solid var(--brand)' }}>
                    <strong style={{ fontSize: 15 }}>{t}</strong>
                    <p style={{ fontSize: 14, color: 'var(--ink-soft)', marginTop: 3 }}>{d}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* mission + products */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <Reveal>
              <span className="eyebrow">Our mission</span>
              <h2 className="h-section mt-4">Technology that solves<br /><span className="serif-i" style={{ color: 'var(--brand)' }}>everyday problems.</span></h2>
              <p className="lede mt-6">
                Rubra is an Indian technology startup building digital products that improve how
                people work, connect and access opportunities — simple, accessible and human.
                Not technology for its own sake: products with real social and economic impact.
              </p>
              <p className="lede mt-4">
                Our first product, <strong>WorkLink</strong>, began with a simple idea:
                millions of daily-wage workers still find work by word of mouth, while employers
                struggle to find reliable local help. WorkLink lets workers showcase their skills,
                experience and location — and lets employers post jobs and hire directly,
                without middlemen.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <BorderGlow edgeSensitivity={30} glowColor="70 120 255" backgroundColor="rgba(12,12,12,0.55)" borderRadius={24} glowRadius={40} glowIntensity={0.8} coneSpread={25} colors={['#3d8bff', '#5aa2ff', '#7c5cff']} fillOpacity={0.4}>
                <div style={{ padding: 'clamp(24px,3.5vw,38px)' }}>
                  <div className="eyebrow" style={{ color: 'var(--blue)' }}>WorkLink</div>
                  <h3 style={{ fontSize: 'clamp(1.3rem,2.4vw,1.8rem)', margin: '10px 0 20px' }}>Work, linked.</h3>
                  <div className="grid-2" style={{ gap: 18 }}>
                    <div>
                      <strong style={{ fontSize: 13, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--ink-faint)' }}>For workers</strong>
                      <ul style={{ margin: '10px 0 0', padding: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 13.5, color: 'var(--ink-soft)' }}>
                        {['Profile with skills & location', 'Discover nearby jobs', 'View details before applying', 'Connect directly with employers'].map(x => <li key={x}>— {x}</li>)}
                      </ul>
                    </div>
                    <div>
                      <strong style={{ fontSize: 13, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--ink-faint)' }}>For employers</strong>
                      <ul style={{ margin: '10px 0 0', padding: 0, listStyle: 'none', display: 'grid', gap: 8, fontSize: 13.5, color: 'var(--ink-soft)' }}>
                        {['Post work requirements fast', 'Find workers by skill & location', 'Contact directly', 'Hire without intermediaries'].map(x => <li key={x}>— {x}</li>)}
                      </ul>
                    </div>
                  </div>
                  <p style={{ marginTop: 20, fontSize: 13, color: 'var(--ink-faint)' }}>Serving communities in Kashmir today — expanding across India next.</p>
                </div>
              </BorderGlow>
            </Reveal>
          </div>
        </div>
      </section>

      {/* timeline */}
      <section className="section">
        <div className="container">
          <Reveal className="center">
            <span className="eyebrow" style={{ justifyContent: 'center' }}>The story so far</span>
            <h2 className="h-section" style={{ marginTop: 14 }}>Built remote.<br /><span className="serif-i" style={{ color: 'var(--brand)' }}>Shipped worldwide.</span></h2>
          </Reveal>
          <div className="container" style={{ maxWidth: 720, marginTop: 44 }}>
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 80}>
                <div className="tl-item">
                  <div className="tl-year">{t.year}</div>
                  <div><strong style={{ fontSize: 15 }}>{t.t}</strong><p>{t.d}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <LaserCTA
        eyebrow="Your turn"
        title={<>Want to be part of the <span className="serif-i" style={{ color: 'var(--brand)' }}>next chapter?</span></>}
        sub="Client work, product collabs, or joining the studio — start the conversation."
        height={360}
      >
        <div className="hero-ctas" style={{ justifyContent: 'center' }}>
          <Link className="btn btn-red" to="/contact">Start a project</Link>
          <Link className="btn btn-ghost" to="/work-with-us">Work with us</Link>
        </div>
      </LaserCTA>
    </>
  );
}
