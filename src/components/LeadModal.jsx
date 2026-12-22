import { useEffect, useMemo, useState } from 'react';
import { SERVICES } from '../lib/data.js';
import { db } from '../lib/supabase.js';
import { track, getSessionId } from '../lib/track.js';
import Lightning from './Lightning.jsx';
import SlingButton from './SlingButton.jsx';
import Lightfall from './Lightfall.jsx';

const OTHER = { id: 'other', title: 'Something else', blurb: 'Have a custom idea? Describe it in your own words.', subs: ['Not sure yet', 'A one-off project', 'Long-term collaboration', 'Just saying hi'] };
const CATS = [...SERVICES, OTHER];

const icons = {
  globe: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18"/></svg>,
  pen: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/></svg>,
  film: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M17 4v16M2 9h5M2 15h5M17 9h5M17 15h5"/></svg>,
  cube: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2l9 5v10l-9 5-9-5V7l9-5z"/><path d="M12 22V12M3 7l9 5 9-5"/></svg>,
  share: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>,
  megaphone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 11l14-5v12L3 13v-2z"/><path d="M7 13v5a2 2 0 004 0v-3"/><path d="M19 8a4 4 0 010 8"/></svg>,
  spark: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/></svg>,
};

const deviceInfo = () => ({
  ua: navigator.userAgent,
  screen: `${screen.width}x${screen.height}`,
  tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
  lang: navigator.language,
  sid: getSessionId(),
});

export default function LeadModal({ open, onClose, preset, context = 'project' }) {
  const [step, setStep] = useState(0);
  const [cat, setCat] = useState(null);
  const [subs, setSubs] = useState([]);
  const [customOpen, setCustomOpen] = useState(false);
  const [customText, setCustomText] = useState('');
  const [otherText, setOtherText] = useState('');
  const [form, setForm] = useState({ name: '', email: '', mobile: '', address: '', message: '' });
  const [errors, setErrors] = useState({});
  const [phase, setPhase] = useState('form'); // form | launching | success
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (open) {
      setStep(0); setCat(null); setSubs([]); setCustomOpen(false); setCustomText(''); setOtherText('');
      setForm({ name: '', email: '', mobile: '', address: '', message: preset?.job ? `Applying for: ${preset.job.title}` : '' });
      setErrors({}); setPhase('form'); setBusy(false);
      track.leadOpen();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open, preset]);

  useEffect(() => {
    if (!open) return;
    const onKey = e => { if (e.key === 'Escape' && phase !== 'launching') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, phase, onClose]);

  const totalSteps = context === 'career' ? 2 : 3;
  const isCareer = context === 'career';

  const canNext = useMemo(() => {
    if (step === 0) return Boolean(cat);
    if (step === 1) return subs.length > 0 || customText.trim() || cat?.id === 'other';
    return true;
  }, [step, cat, subs, customText]);

  const subLabel = [...subs, ...(customText.trim() ? [customText.trim()] : [])].join(', ');

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please tell us your name';
    if (form.email.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) e.email = 'Enter a valid email';
    if (!form.mobile.trim()) e.mobile = 'Mobile number is required';
    else if (!/^[+\d][\d\s-]{7,}$/.test(form.mobile.trim())) e.mobile = 'Enter a valid mobile number';
    setErrors(e);
    return !Object.keys(e).length;
  };

  const submit = async () => {
    if (busy || phase !== 'form') return;
    if (!validate()) return;
    setBusy(true);
    setPhase('launching'); // rocket lifts off

    const serviceLabel = isCareer
      ? `Career — ${cat?.title ?? 'general'}`
      : `${cat?.title ?? ''}${subLabel ? ' · ' + subLabel : ''}${otherText ? ' — ' + otherText : ''}`;

    const lead = {
      service: serviceLabel,
      category: cat?.id ?? null,
      subcategory: subLabel || null,
      other_text: otherText || null,
      name: form.name.trim(),
      email: form.email.trim(),
      mobile: form.mobile.trim() || null,
      address: form.address.trim() || null,
      message: form.message.trim() || null,
      context,
      job_id: preset?.job?.id ?? null,
      job_title: preset?.job?.title ?? null,
      ...deviceInfo(),
      created_at: new Date().toISOString(),
    };

    // brief pause so the "sending" state reads, then store the lead —
    // it shows up in the admin panel via db.fetchLeads()
    setTimeout(async () => {
      await db.insertLead(lead);
      track.leadSubmit({ service: lead.service, context });
      setPhase('success');
    }, 800);
  };

  if (!open) return null;

  const field = (key, label, props = {}) => (
    <div className="field">
      <label>{label} {props.optional && <span className="opt">(optional)</span>}</label>
      <input
        value={form[key]} onChange={set(key)}
        placeholder={props.placeholder || ''}
        type={props.type || 'text'}
      />
      {errors[key] && <small style={{ color: 'var(--brand)', fontSize: 12 }}>{errors[key]}</small>}
    </div>
  );

  return (
    <div className="modal-backdrop" onClick={e => { if (e.target === e.currentTarget && phase !== 'launching') onClose(); }}>
      <div className="modal-shell">
          <div className="modal-card">
            <div className="modal-bolt-bg" aria-hidden="true">
              <Lightning
                color="#ff4d4d"
                bolts={1}
                spread={0.6}
                branches={0.25}
                xOffset={0}
                angle={0}
                size={1}
                thickness={1}
                glow={1.35}
                intensity={1}
                speed={0.45}
                flicker={0.15}
                mouseInteraction={true}
                mouseStrength={1}
                clickStrike={true}
                intro={true}
                fade={0.4}
                opacity={1}
                lightMode={false}
                dpr={1}
              />
            </div>
            <button className="modal-close" onClick={onClose} aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>

            {phase === 'success' ? (
              <div className="success-overlay">
                <div className="success-rays" aria-hidden="true">
                  <Lightfall
                    colors={["#ff7272"]}
                    backgroundColor="#ff8a8a"
                    speed={0.3}
                    streakCount={2}
                    streakWidth={0.8}
                    twinkle={0.3}
                    backgroundGlow={0.1}
                    headGlow={0.6}
                    bloom={0.35}
                    mouseInteraction
                    holdToWarp
                    intro
                  />
                </div>
                <div className="check-ring">
                  <svg viewBox="0 0 52 52">
                    <circle className="ring-track" cx="26" cy="26" r="23" />
                    <path d="M14 27l8 8 16-18" />
                  </svg>
                </div>
                <h3>Thank you{form.name ? `, ${form.name.split(' ')[0]}` : ''}.</h3>
                <p>We received your details and our rocket is on its way. We'll contact you soon.</p>
                <button className="btn btn-primary" onClick={onClose}>Done</button>
              </div>
            ) : (
              <>
                <div className="modal-head">
                  <span className="eyebrow">{isCareer ? 'Join Rubra' : 'Start a project'}</span>
                  <h2>{phase === 'launching' ? 'Sending it up…' : step === 0 ? 'What should we build?' : step === 1 ? 'Narrow it down' : 'Almost there'}</h2>
                  <p>
                    {step === 0 && 'Pick the closest match — or tell us it’s something else entirely.'}
                    {step === 1 && 'Choose what fits best. You can always add detail below.'}
                    {step === 2 && <>Where do we reach you? Mobile is the only must.<br /><span style={{ color: 'var(--brand)', fontWeight: 600 }}>{cat?.title}{subLabel ? ` · ${subLabel}` : ''}{otherText ? ` — ${otherText}` : ''}</span></>}
                  </p>
                </div>

                <div className="step-dots">
                  {Array.from({ length: totalSteps }).map((_, i) => (
                    <span key={i} className={i <= step ? 'on' : ''} />
                  ))}
                </div>
                <div className="step-label mono">
                  {isCareer ? 'Quick apply' : 'Project brief'} · Step {step + 1} of {totalSteps}
                </div>

                <div className="step-pane" key={step}>
                {step === 0 && (
                  <div className="cat-grid">
                    {CATS.map(c => (
                      <button key={c.id} className={`cat-btn ${cat?.id === c.id ? 'on' : ''}`}
                        style={c.id === 'other' ? { borderStyle: 'dashed', borderColor: 'rgba(255,42,26,.5)' } : undefined}
                        onClick={() => { setCat(c); setSubs([]); setCustomOpen(false); setCustomText(''); }}>
                        <span className="cat-ico">{icons[c.icon] || icons.spark}</span>
                        <span>
                          <strong>{c.title}</strong>
                          <small>{c.blurb}</small>
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {step === 1 && cat && (
                  <>
                    <p className="mono" style={{ fontSize: 12, color: 'var(--ink-faint)', marginBottom: 10 }}>Pick any that fit — you can choose more than one.</p>
                    <div className="sub-grid">
                      {cat.subs.map(s => (
                        <button key={s} className={`sub-chip ${subs.includes(s) ? 'on' : ''}`}
                          onClick={() => setSubs(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])}>{s}</button>
                      ))}
                      <button className={`sub-chip ${customOpen ? 'on' : ''}`}
                        style={{ borderStyle: 'dashed', borderColor: 'rgba(255,42,26,.55)' }}
                        onClick={() => setCustomOpen(o => !o)}>+ Custom</button>
                    </div>
                    {customOpen && (
                      <div className="field mt-4">
                        <label>Your own idea</label>
                        <textarea value={customText} onChange={e => setCustomText(e.target.value)} placeholder="Describe it your way — anything we didn't list…" />
                      </div>
                    )}
                    {cat.id === 'other' && (
                      <div className="field mt-6">
                        <label>In your own words</label>
                        <textarea value={otherText} onChange={e => setOtherText(e.target.value)} placeholder="Describe the idea, the vibe, the deadline…" />
                      </div>
                    )}
                  </>
                )}

                {step === 2 && (
                  <div className="form-row" style={{ display: 'block' }}>
                    <div className="grid-2">
                      {field('name', 'Your name')}
                      {field('email', 'Email', { optional: true, type: 'email', placeholder: 'you@example.com (optional)' })}
                    </div>
                    <div className="grid-2">
                      {field('mobile', 'Mobile number', { placeholder: '+91 …' })}
                      {field('address', 'Address', { optional: true, placeholder: 'City, country' })}
                    </div>
                    <div className="field">
                      <label>Anything else? <span className="opt">(optional)</span></label>
                      <textarea value={form.message} onChange={set('message')} placeholder="Timeline, budget, references, wild ideas…" />
                    </div>
                  </div>
                )}
                </div>

                <div className="modal-nav">
                  {step > 0 ? (
                    <button className="btn btn-ghost btn-sm" onClick={() => setStep(s => s - 1)}>Back</button>
                  ) : <span />}
                  {step < totalSteps - 1 ? (
                    <button className="btn btn-primary" disabled={!canNext} style={{ opacity: canNext ? 1 : .45 }} onClick={() => setStep(s => s + 1)}>
                      Continue
                    </button>
                  ) : phase === 'form' ? (
                    <SlingButton
                      onSend={submit}
                      disabled={busy}
                      ariaLabel={isCareer ? 'Apply now' : 'Send project brief'}
                      padColor="#ff1f1f"
                      iconColor="#18181b"
                      accentColor="#ff1f1f"
                      wellColor="#1c1c1c"
                      bandColor="#4a4a4a"
                      size={56}
                      strokeWidth={3}
                      armAt={48}
                      maxPull={160}
                      launchSpeed={2600}
                      recoil={0.2}
                      flight={120}
                      particles={14}
                      spread={60}
                      axis="any"
                      tapSends
                    />
                  ) : null}
                </div>
              </>
            )}
          </div>
      </div>
    </div>
  );
}
