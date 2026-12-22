import { useEffect, useRef, useState } from 'react';
import CrystalizedBall from '../components/CrystalizedBall.jsx';
import '../components/CrystalizedBall.css';
import AeroShards from '../components/AeroShards.jsx';
import '../components/AeroShards.css';
import Reveal from '../components/Reveal.jsx';
import BorderGlow from '../components/BorderGlow.jsx';
import '../components/BorderGlow.css';
import ParticleRays from '../components/ParticleRays.jsx';
import '../components/ParticleRays.css';
import LaserCTA from '../components/LaserCTA.jsx';
import { db } from '../lib/supabase.js';

export default function WorkWithUs({ onApplyCareer }) {
  const stageRef = useRef(null);
  const [shardsOk, setShardsOk] = useState(true);
  const [shardErr, setShardErr] = useState(null);
  const [jobs, setJobs] = useState(null);

  useEffect(() => {
    db.fetchJobs().then(rows => {
      setJobs((rows || []).filter(j => (j.status || 'open') === 'open'));
    });
  }, []);

  return (
    <>
      {/* orb hero */}
      <section className="orb-stage">
        {shardsOk ? (
          <AeroShards
            shardColor="#5a1508"
            accentColor="#ff2a1a"
            placement="full"
            material="glass"
            markers="plus"
            count={window.innerWidth < 768 ? 400 : 800}
            shardSize={1.1}
            depthOfField={0.45}
            vignette={0.2}
            glow={0.35}
            dpr={1.25}
            mouseInteraction
            pulseOnClick={false}
            holdToGather={false}
            intro={false}
            onError={err => {
              console.error('[AeroShards]', err);
              setShardErr(String(err?.message || err));
              setShardsOk(false);
            }}
          />
        ) : (
          <CrystalizedBall
            preset="plasma"
            color="#ff6464"
            size={0.62}
            crackle={0.85}
            fill={0.5}
            interactive
            hoverStrength={0.7}
            theme="dark"
          />
        )}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(55% 75% at 18% 50%, rgba(0,0,0,.6), transparent 70%)',
        }} />
        <div className="container orb-copy">
          <Reveal>
            <span className="eyebrow">Work with us</span>
            <h1 className="h-display" style={{ marginTop: 16, maxWidth: '12ch', textShadow: '0 2px 40px rgba(0,0,0,.9)' }}>
              Make work that <span className="serif-i" style={{ color: 'var(--brand)' }}>feels alive.</span>
            </h1>
            <p className="lede mt-6" style={{ textShadow: '0 1px 24px rgba(0,0,0,.9)', maxWidth: '46ch' }}>
              We're a small senior team that takes on a handful of projects and roles at a time.
              If you do the best work of your life here, we'll do the same for you.
            </p>
            <div className="hero-ctas">
              <button className="btn btn-red" onClick={() => onApplyCareer()}>Apply now</button>
              <a className="btn btn-ghost" href="/work">See our work first</a>
            </div>
          </Reveal>
          {shardErr && (
            <div style={{
              marginTop: 18, fontSize: 11, fontFamily: 'monospace', color: '#ff8a8a',
              background: 'rgba(0,0,0,.6)', padding: '6px 10px', borderRadius: 8,
              display: 'inline-block', maxWidth: '60ch', wordBreak: 'break-all',
            }}>
              AeroShards error: {shardErr}
            </div>
          )}
        </div>
      </section>

      {/* open roles */}
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Open roles</span>
            <h2 className="h-section" style={{ marginTop: 14 }}>Current openings</h2>
            <p className="lede mt-4">Don't see your role? Write to us anyway — we read everything.</p>
          </Reveal>
          <div className="job-list mt-8">
            {jobs === null && (
              <div className="job-row" style={{ opacity: .6 }}>
                <div><h4>Loading openings…</h4></div>
              </div>
            )}
            {jobs?.map((j, i) => (
              <Reveal key={j.id} delay={i * 70}>
                <div className="job-row card-hover job-row-rich">
                  <div style={{ minWidth: 0 }}>
                    <h4>{j.title}</h4>
                    <div className="loc">
                      {[j.location, j.job_type].filter(Boolean).join(' · ') || 'Remote'}
                      {j.comp_type ? ` · ${j.comp_type}${j.comp_details ? ` — ${j.comp_details}` : ''}` : ''}
                    </div>
                    {j.description && <p className="job-desc">{j.description}</p>}
                    {j.requirements && <p className="job-req">{j.requirements}</p>}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 }}>
                    <button className="btn btn-primary" style={{ padding: '10px 20px', fontSize: 13 }}
                      onClick={() => onApplyCareer(j)}>
                      Apply
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
            {jobs && !jobs.length && (
              <Reveal>
                <div className="job-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 14 }}>
                  <div>
                    <h4>No openings right now</h4>
                    <p className="job-desc" style={{ marginTop: 6 }}>Every role is filled or paused — but we're always reading applications. Tell us what you're great at.</p>
                  </div>
                  <button className="btn btn-primary" style={{ padding: '10px 20px', fontSize: 13 }} onClick={() => onApplyCareer()}>Introduce yourself</button>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* life at rubra */}
      <section className="section" style={{ background: 'var(--bg-soft)', borderTop: '1px solid var(--line)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.85 }}>
          <ParticleRays color="#ff1f1f" particleColor="#ff9270" spread={1.1} length={1} intensity={0.8} particleCount={2500} particleSize={0.9} sparkle={0.8} rippleStrength={0.8} intro introDuration={1.6} />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <Reveal>
              <h2 className="h-section">How we treat<br /><span className="serif-i" style={{ color: 'var(--brand)' }}>our own.</span></h2>
              <div style={{ display: 'grid', gap: 16, marginTop: 28 }}>
                {[
                  ['Senior from day one', 'No busywork, no hand-holding layers. Your work ships under your name.'],
                  ['Flexible & remote-first', 'Work from anywhere — async-friendly with real overlap hours.'],
                  ['Paid properly', 'Market rates, prompt invoices, profit-share on our own products.'],
                  ['Real ownership', 'If you build it, it\'s yours to point at. Portfolio pieces welcome, credit always.'],
                ].map(([t, d]) => (
                  <div key={t} style={{ display: 'flex', gap: 14 }}>
                    <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--brand-soft)', color: 'var(--brand)', display: 'grid', placeItems: 'center', flex: '0 0 34px', fontWeight: 700, fontFamily: 'var(--font-display)', fontSize: 14 }}>✓</div>
                    <div><strong style={{ fontSize: 15 }}>{t}</strong><p style={{ fontSize: 14, color: 'var(--ink-soft)', marginTop: 3 }}>{d}</p></div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={120}>
              <BorderGlow edgeSensitivity={30} glowColor="260 80 65" backgroundColor="rgba(12,12,12,0.55)" borderRadius={26} glowRadius={40} glowIntensity={0.85} coneSpread={25} colors={['#ff1f1f', '#ff4d3d', '#ff7a5c']} fillOpacity={0.4}>
                <div style={{ padding: 'clamp(26px,4vw,42px)' }}>
                  <div className="eyebrow">From the CEO</div>
                  <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.2rem,2vw,1.5rem)', lineHeight: 1.45, marginTop: 14, color: 'var(--ink)' }}>
                    "I started Rubra because I was tired of agencies that felt like factories.
                    If you're the kind of person who sweats the kerning at 1am — we should talk."
                  </p>
                  <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'linear-gradient(135deg,var(--brand),var(--rose))', display: 'grid', placeItems: 'center', color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 700 }}>AD</div>
                    <div><strong style={{ fontSize: 14.5 }}>Areeb Altaf Dar</strong><div style={{ fontSize: 12.5, color: 'var(--ink-faint)' }}>Founder & CEO, Rubra</div></div>
                  </div>
                </div>
              </BorderGlow>
            </Reveal>
          </div>
        </div>
      </section>

      <LaserCTA
        eyebrow="Your turn"
        title={<>Ready to make work that <span className="serif-i" style={{ color: 'var(--brand)' }}>feels alive?</span></>}
        sub="A handful of roles and projects open at a time — tell us what you're into."
        height={360}
      >
        <div className="hero-ctas" style={{ justifyContent: 'center' }}>
          <button className="btn btn-red" onClick={() => onApplyCareer()}>Apply now</button>
          <a className="btn btn-ghost" href="/work">See our work first</a>
        </div>
      </LaserCTA>
    </>
  );
}
