import { useEffect, useState } from 'react';
import { db } from '../lib/supabase.js';
import { track, getSessionId } from '../lib/track.js';
import Lightning from './Lightning.jsx';
import SlingButton from './SlingButton.jsx';
import Lightfall from './Lightfall.jsx';

const PRESET_ROLES = [
  'Video Editor',
  'Motion Graphics Designer',
  'React / Web Developer',
  'Brand / Graphic Designer',
  '3D Artist / Generalist',
  'Social Media Manager',
];

const deviceInfo = () => ({
  ua: navigator.userAgent,
  screen: `${screen.width}x${screen.height}`,
  tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
  lang: navigator.language,
  sid: getSessionId(),
});

export default function CareerModal({ open, onClose, job = null }) {
  const [jobs, setJobs] = useState([]);
  const [jobId, setJobId] = useState('');
  const [form, setForm] = useState({ name: '', email: '', mobile: '', portfolio: '', skills: '', experience: '', message: '' });
  const [errors, setErrors] = useState({});
  const [phase, setPhase] = useState('form'); // form | launching | success
  const [busy, setBusy] = useState(false);

  const presetRole = jobId.startsWith('preset:') ? jobId.slice(7) : null;
  const dbJob = job || jobs.find(j => j.id === jobId) || null;
  const selectedJob = dbJob || (presetRole ? { id: null, title: presetRole } : null);

  useEffect(() => {
    if (!open) return;
    db.fetchJobs().then(rows => setJobs((rows || []).filter(j => (j.status || 'open') === 'open')));
  }, [open]);

  useEffect(() => {
    if (open) {
      setJobId(job?.id || '');
      setForm({ name: '', email: '', mobile: '', portfolio: '', skills: '', experience: '', message: '' });
      setErrors({}); setPhase('form'); setBusy(false);
      track.event('career_modal_open');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open, job]);

  useEffect(() => {
    if (!open) return;
    const onKey = e => { if (e.key === 'Escape' && phase !== 'launching') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, phase, onClose]);

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please tell us your name';
    if (form.email.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) e.email = 'Enter a valid email';
    if (!form.mobile.trim()) e.mobile = 'Mobile number is required';
    else if (!/^[+\d][\d\s-]{7,}$/.test(form.mobile.trim())) e.mobile = 'Enter a valid mobile number';
    if (!form.skills.trim()) e.skills = 'Tell us what you do — even a rough idea helps';
    setErrors(e);
    return !Object.keys(e).length;
  };

  const submit = async () => {
    if (busy || phase !== 'form') return;
    if (!validate()) return;
    setBusy(true);
    setPhase('launching');

    const lead = {
      service: `Career — ${selectedJob ? selectedJob.title : 'General application'}`,
      category: 'career',
      subcategory: null,
      other_text: null,
      name: form.name.trim(),
      email: form.email.trim(),
      mobile: form.mobile.trim() || null,
      address: null,
      message: form.message.trim() || null,
      skills: form.skills.trim(),
      experience: form.experience.trim() || null,
      resume_link: form.portfolio.trim() || null,
      context: 'career',
      job_id: selectedJob?.id ?? null,
      job_title: selectedJob?.title ?? null,
      status: 'new',
      ...deviceInfo(),
      created_at: new Date().toISOString(),
    };

    setTimeout(async () => {
      await db.insertLead(lead);
      track.leadSubmit({ service: lead.service, context: 'career' });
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

  const area = (key, label, props = {}) => (
    <div className="field">
      <label>{label} {props.optional && <span className="opt">(optional)</span>}</label>
      <textarea value={form[key]} onChange={set(key)} placeholder={props.placeholder || ''} />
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
              <h3>Application received{form.name ? `, ${form.name.split(' ')[0]}` : ''}.</h3>
              <p>Thanks for putting yourself out there. We'll review your work and reach out if it's a fit.</p>
              <button className="btn btn-primary" onClick={onClose}>Done</button>
            </div>
          ) : (
            <>
              <div className="modal-head">
                <span className="eyebrow">Join Rubra</span>
                <h2>{phase === 'launching' ? 'Sending it up…' : 'Tell us about you.'}</h2>
                <p>
                  What you make, what you've done, how to reach you — that's everything we need to start a conversation.
                  {selectedJob && <><br /><span style={{ color: 'var(--brand)', fontWeight: 600 }}>Applying for: {selectedJob.title}</span></>}
                </p>
              </div>

              <div className="step-pane">
                {!job && (
                  <div className="field">
                    <label>Applying for</label>
                    <div className="career-select">
                      <select value={jobId} onChange={e => setJobId(e.target.value)}>
                        <option value="">General application — no specific role</option>
                        {jobs.length > 0 && <optgroup label="Open roles">{jobs.map(j => <option key={j.id} value={j.id}>{j.title}</option>)}</optgroup>}
                        <optgroup label="Roles we hire for">{PRESET_ROLES.map(r => <option key={r} value={`preset:${r}`}>{r}</option>)}</optgroup>
                      </select>
                      <svg className="career-select-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6"/></svg>
                    </div>
                  </div>
                )}
                <div className="grid-2">
                  {field('name', 'Your name')}
                  {field('email', 'Email', { optional: true, type: 'email', placeholder: 'you@example.com (optional)' })}
                </div>
                <div className="grid-2">
                  {field('mobile', 'Mobile number', { placeholder: '+91 …' })}
                  {field('portfolio', 'Portfolio / resume link', { optional: true, placeholder: 'behance.net/you, github.com/you, drive.google.com/…' })}
                </div>
                {area('skills', 'What do you do? Your skills', { placeholder: 'e.g. "Motion designer — 3 yrs, I cut reels and title sequences. Strong in After Effects, light in 3D." Tell us the real stuff.' })}
                {area('experience', 'Experience & background', { optional: true, placeholder: 'Where you\'ve worked, what you shipped, what you\'re proud of…' })}
                {area('message', 'Anything else?', { optional: true, placeholder: 'Availability, notice period, wild ideas…' })}
              </div>

              <div className="modal-nav">
                <span />
                {phase === 'form' ? (
                  <SlingButton
                    onSend={submit}
                    disabled={busy}
                    ariaLabel="Send application"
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
