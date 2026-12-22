import { useEffect } from 'react';
import AcidSquares from '../components/AcidSquares.jsx';
import '../components/AcidSquares.css';
import Reveal from '../components/Reveal.jsx';
import BorderGlow from '../components/BorderGlow.jsx';
import '../components/BorderGlow.css';
import Heatwave from '../components/Heatwave.jsx';
import '../components/Heatwave.css';
import { track } from '../lib/track.js';

const channels = [
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4h16v16H4z"/><path d="M4 7l8 6 8-6"/></svg>, label: 'Email', value: 'contact@rubrastudios.site', href: 'mailto:contact@rubrastudios.site' },
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 11.5a8.5 8.5 0 01-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1121 11.5z"/></svg>, label: 'WhatsApp', value: '+91 97978 80882', href: 'https://wa.me/919797880882' },
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 21s7-5.5 7-11a7 7 0 10-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>, label: 'Studio', value: 'Remote — worldwide', href: null },
  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>, label: 'Response time', value: 'Within 48 hours, usually faster', href: null },
];

export default function Contact({ onStartProject }) {
  useEffect(() => { track.event('contact_view'); }, []);

  return (
    <>
      <section className="contact-hero">
        <AcidSquares
          color="#000000"
          accentColor="#ff1f1f"
          secondaryColor="#ff5a48"
          tileSize={1}
          gap={0.12}
          roundness={0.25}
          rotation={35}
          waves={1}
          pulse={1}
          lighting="split"
          tilt={0.7}
          grain={0.1}
          intro
          mouseInteraction
        />
        <div className="container contact-hero-inner">
          <Reveal>
            <span className="eyebrow" style={{ color: 'var(--brand)' }}>Contact</span>
            <h1 style={{ marginTop: 16 }}>Tell us what<br /><span className="serif-i">you\'re imagining.</span></h1>
            <p style={{ color: 'var(--ink-soft)', maxWidth: '50ch', marginTop: 18, fontSize: 16 }}>
              A form, an email, a WhatsApp — whatever's easiest. A human (probably Areeb) reads every message.
            </p>
            <div className="hero-ctas">
              <button className="btn btn-red" onClick={onStartProject}>Start a project</button>
            </div>
          </Reveal>
        </div>
        <img className="hero-logo" src="/assets/rubra-logo-white.png" alt="Rubra Studios" />
      </section>

      <section className="section" style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.5 }}>
          <Heatwave
            colors={['#ff0000', '#ff4d3d', '#8c3c3c', '#f28c8c', '#ffd9d9']}
            source="bottom"
            spacing={1.1}
            spread={1}
            heat={0.75}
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
        <div className="container contact-grid" style={{ position: 'relative', zIndex: 1 }}>
          <Reveal>
            <div style={{ display: 'grid', gap: 14 }}>
              {channels.map(c => (
                <BorderGlow key={c.label} edgeSensitivity={30} glowColor="350 90 60" backgroundColor="rgba(12,12,12,0.55)" borderRadius={18} glowRadius={30} glowIntensity={0.65} coneSpread={25} colors={['#ff1f1f', '#ff4d3d', '#ff7a5c']} fillOpacity={0.35}>
                  <div className="info-card" style={{ padding: 22 }}>
                    <div className="info-row">
                      <div className="ic">{c.icon}</div>
                      <div>
                        <strong>{c.label}</strong>
                        {c.href ? <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{c.value}</a> : <span>{c.value}</span>}
                      </div>
                    </div>
                  </div>
                </BorderGlow>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <BorderGlow edgeSensitivity={30} glowColor="350 90 60" backgroundColor="rgba(12,12,12,0.55)" borderRadius={24} glowRadius={40} glowIntensity={0.8} coneSpread={25} colors={['#ff1f1f', '#ff4d3d', '#ff7a5c']} fillOpacity={0.4}>
              <div style={{ padding: 'clamp(26px,4vw,42px)' }}>
                <h2 className="h-section" style={{ fontSize: 'clamp(1.5rem,3vw,2.1rem)' }}>Before you write —</h2>
                <div style={{ display: 'grid', gap: 16, marginTop: 26 }}>
                  {[
                    ['It starts with a conversation', 'The project form asks what you want built — no 20-field interrogation. We figure out scope together.'],
                    ['You\'ll talk to the makers', 'No account managers, no tickets. The person who scopes your project is the person who builds it.'],
                    ['Budgets are welcome, not required', 'Share a range if you have one — it helps us right-size the proposal. Silence is fine too.'],
                    ['NDA-friendly', 'Working on something quiet? Say so in the message and we\'ll keep it that way.'],
                  ].map(([t, d]) => (
                    <div key={t} style={{ display: 'flex', gap: 14 }}>
                      <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--brand-soft)', color: 'var(--brand)', display: 'grid', placeItems: 'center', flex: '0 0 34px', fontWeight: 700, fontFamily: 'var(--font-display)', fontSize: 14 }}>✓</div>
                      <div><strong style={{ fontSize: 15 }}>{t}</strong><p style={{ fontSize: 14, color: 'var(--ink-soft)', marginTop: 3 }}>{d}</p></div>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <button className="btn btn-red" onClick={onStartProject}>Start a project</button>
                </div>
              </div>
            </BorderGlow>
          </Reveal>
        </div>
      </section>
    </>
  );
}
