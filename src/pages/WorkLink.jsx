import { useRef } from 'react';
import { Link } from 'react-router-dom';
import GhostFibers from '../components/GhostFibers.jsx';
import MoltenMetal from '../components/MoltenMetal.jsx';
import LaserFlow from '../components/LaserFlow.jsx';
import ColorBends from '../components/ColorBends.jsx';
import Lightning from '../components/Lightning.jsx';
import Reveal from '../components/Reveal.jsx';

const APK_URL = 'https://archive.org/download/worklink/WorkLink.apk';

const workerPoints = [
  'Create a profile with your skills, description, and location',
  'Discover local work posted by nearby employers',
  'See clear work details before deciding to reach out',
  'Stay in control of how and when employers can contact you',
];

const employerPoints = [
  'Post clear work requirements for local tasks and projects',
  'Browse worker profiles with skills, descriptions, and locations',
  'Reach workers directly to discuss work and availability',
  'Build ongoing relationships with trusted local workers',
];

export default function WorkLink() {
  const cardRef = useRef(null);

  return (
    <div className="wl-page">
      {/* molten metal — whole page backdrop */}
      <div className="wl-bg" aria-hidden="true">
        <MoltenMetal
          colors={['#1a2fb8', '#3847ff', '#6ea8ff']}
          coreColor="#dbe6ff"
          speed={0.3}
          scale={3.4}
          detail={3}
          glow={1.5}
          thickness={1}
          haze={0.8}
          mouseInteraction
          flareOnClick
          dpr={1}
        />
      </div>

      {/* ============ HERO ============ */}
      <section className="wl-hero">
        <div className="wl-hero-fx" aria-hidden="true">
          <GhostFibers
            glowColor="#2740ff"
            secondaryColor="#6ea8ff"
            layers={3}
            twist={1.2}
            threads={72}
            fiberStyle="dots"
            depthOfField={0.85}
            hoverEffect="focus"
            intro={true}
            mouseInteraction={true}
            dpr={1}
          />
        </div>
        <div className="container wl-hero-copy">
          <Reveal>
            <img src="/assets/worklinklogo.png" alt="WorkLink" className="wl-logo" />
            <span className="eyebrow" style={{ color: '#9db8ff' }}>WorkLink · by Rubra</span>
            <h1 className="wl-title">
              Work, <span className="serif-i">linked.</span>
            </h1>
            <p className="lede" style={{ color: 'rgba(255,255,255,.85)' }}>
              A modern work platform that connects daily wage workers and employers
              around nearby opportunities — one focused, easy-to-use app.
            </p>
            <div className="hero-ctas">
              <span className="btn-bolt">
                <Lightning
                  color="#4d6bff"
                  bolts={1}
                  spread={0.6}
                  branches={0.2}
                  xOffset={0}
                  angle={90}
                  size={1.3}
                  thickness={1}
                  glow={0.75}
                  intensity={1}
                  speed={2.2}
                  flicker={0.9}
                  mouseInteraction={true}
                  mouseStrength={1}
                  clickStrike={true}
                  intro={true}
                  fade={0}
                  opacity={1}
                  lightMode={false}
                  dpr={1}
                />
                <a className="btn btn-light" href={APK_URL} download>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16" /></svg>
                  Download WorkLink app
                </a>
              </span>
              <a className="btn btn-ghost" href="#how-it-works">How it works</a>
            </div>
            <div className="svc-tags mt-6">
              {['For workers', 'For employers', 'No middlemen', 'Local first'].map(t => (
                <span key={t} className="chip" style={{ background: 'rgba(120,160,255,.14)', borderColor: 'rgba(120,160,255,.3)', color: '#cfe0ff' }}>{t}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ FOR WORKERS / EMPLOYERS ============ */}
      <section className="section wl-section" id="how-it-works">
        <div className="container">
          <Reveal className="center">
            <span className="eyebrow" style={{ justifyContent: 'center', color: '#9db8ff' }}>Who it's for</span>
            <h2 className="h-section" style={{ marginTop: 14 }}>Built for both sides of <span className="serif-i" style={{ color: '#7ea2ff' }}>the work.</span></h2>
          </Reveal>
          <div className="grid-2 mt-8">
            <Reveal>
              <div className="wl-info-card">
                <span className="eyebrow" style={{ color: '#9db8ff' }}>For workers</span>
                <h3 className="mt-3">Find nearby work without the complexity</h3>
                <p className="lede" style={{ fontSize: 15 }}>Daily wage workers and skilled tradespeople showcase their skills and stay visible to employers who are actively hiring.</p>
                <ul className="wl-list">
                  {workerPoints.map(p => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="wl-info-card">
                <span className="eyebrow" style={{ color: '#9db8ff' }}>For employers</span>
                <h3 className="mt-3">Reach the right person, fast</h3>
                <p className="lede" style={{ fontSize: 15 }}>Homeowners, small businesses and contractors post clear requirements and browse worker profiles directly.</p>
                <ul className="wl-list">
                  {employerPoints.map(p => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ RUBRA FIT ============ */}
      <section className="section wl-section">
        <div className="container">
          <Reveal className="wl-rubra">
            <span className="eyebrow" style={{ color: '#9db8ff' }}>How WorkLink fits into Rubra</span>
            <h2 className="h-section mt-3">The first product from <span className="serif-i" style={{ color: '#7ea2ff' }}>Rubra.</span></h2>
            <p className="lede mt-4">
              WorkLink began with a simple idea: connect workers with local opportunities in a
              simple, trustworthy way. It focuses on people in Kashmir but is designed so the
              same experience can work in many regions.
            </p>
            <p className="lede mt-3" style={{ fontSize: 15 }}>
              Guided by trust, accessibility, community and empowerment — part of a wider
              ecosystem of Rubra products built to feel simple and dependable.
            </p>
            <div className="hero-ctas">
              <Link className="btn btn-ghost" to="/work">See Rubra's work</Link>
              <Link className="btn btn-ghost" to="/about">About Rubra</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ DOWNLOAD CARD + LASER ============ */}
      <section className="section wl-laser-section">
        <div className="container">
          <div className="wl-laser-stage">
            <LaserFlow
              surfaceRef={cardRef}
              beamPosition={0.5}
              color="#3847ff"
              intensity={1.8}
              flare={1.5}
              spread={1.5}
              spill={1}
              fog={0.2}
              dust={1.6}
              dpr={1}
            />
            <div ref={cardRef} className="wl-download-card">
              <img src="/assets/worklink-icon.png" alt="WorkLink" className="wl-icon" />
              <h2>Get WorkLink</h2>
              <p>Free Android app · built and maintained by Rubra in India</p>
              <a className="btn btn-primary wl-dl-btn" href={APK_URL} download>Download APK</a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CONTACT / FOOTER ============ */}
      <section className="wl-contact">
        <div className="wl-contact-bends" aria-hidden="true">
          <ColorBends
            colors={['#3847ff', '#00b4ff', '#9fd8ff']}
            rotation={90}
            speed={0.2}
            scale={1}
            frequency={1}
            warpStrength={1}
            mouseInfluence={1}
            noise={0.15}
            parallax={0.5}
            iterations={1}
            intensity={1.5}
            bandWidth={6}
            transparent
          />
        </div>
        <div className="container wl-contact-inner">
          <Reveal className="center">
            <span className="eyebrow" style={{ justifyContent: 'center', color: '#bcd0ff' }}>Support & feedback</span>
            <h2 className="h-section mt-3">Questions, issues or ideas?</h2>
            <p className="lede mt-4" style={{ color: 'rgba(255,255,255,.8)' }}>
              Reach out directly to Rubra — we read everything.
            </p>
            <div className="hero-ctas" style={{ justifyContent: 'center' }}>
              <a className="btn btn-light" href="mailto:contact@rubrastudios.site">contact@rubrastudios.site</a>
              <a className="btn btn-light" href="https://instagram.com/rubrastudios" target="_blank" rel="noreferrer">@rubrastudios</a>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
}
