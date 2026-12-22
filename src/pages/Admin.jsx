import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { db, supabase, supabaseEnabled, ADMIN_EMAIL, ADMIN_PASSWORD } from '../lib/supabase.js';
import SoftAurora from '../components/SoftAurora.jsx';
import '../components/SoftAurora.css';
import { WORK_CATEGORIES } from '../lib/data.js';
import { isBotUA } from '../lib/track.js';

const AUTH_KEY = 'rubra_admin_auth';
const login = () => sessionStorage.setItem(AUTH_KEY, '1');
const logout = () => sessionStorage.removeItem(AUTH_KEY);
const isAuthed = () => sessionStorage.getItem(AUTH_KEY) === '1';

const fmt = ts => new Date(ts).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
const dayKey = ts => new Date(ts).toDateString();

const LEAD_STATUSES = ['new', 'contacted', 'replied', 'closed'];
const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'];
const COMP_TYPES = ['Fixed salary', 'Hourly', 'Commission-based', 'Per-project', 'Revenue share', 'Equity + salary', 'Unpaid / internship'];

const emptyJob = { title: '', location: 'Remote', job_type: 'Full-time', comp_type: 'Fixed salary', comp_details: '', description: '', requirements: '', status: 'open' };
const emptyWork = { title: '', category: 'Web Development', description: '', link: '', image: '', tags: '', featured: false };

function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState('');

  const submit = e => {
    e.preventDefault();
    if (email.trim().toLowerCase() === ADMIN_EMAIL && pass === ADMIN_PASSWORD) {
      login(); onLogin();
    } else setErr('Invalid credentials.');
  };

  return (
    <div className="admin-login">
      <SoftAurora speed={0.5} scale={1.4} brightness={0.8} color1="#3d0a08" color2="#1a0505" bandHeight={0.3} bandSpread={1.2} spectrum={0.7} opacity={0.8} />
      <form className="card" onSubmit={submit}>
        <img src="/assets/rubra-mark.png.png" alt="Rubra" style={{ height: 40, marginBottom: 18, filter: 'brightness(0) invert(1)' }} />
        <h1>Studio Admin</h1>
        <p style={{ color: 'rgba(255,255,255,.55)', fontSize: 13.5, marginTop: 6 }}>Sign in to manage leads, roles, work and analytics.</p>
        <label>Email</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@studio.com" autoComplete="username" />
        <label>Password</label>
        <input type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••" autoComplete="current-password" />
        {err && <div className="err">{err}</div>}
        <button className="btn" type="submit">Sign in</button>
        {!supabaseEnabled && <p style={{ color: 'rgba(255,255,255,.4)', fontSize: 12, marginTop: 14 }}>Supabase not configured — running on local fallback storage.</p>}
      </form>
    </div>
  );
}

function Stat({ num, lbl, sub }) {
  return (
    <div className="stat-card">
      <div className="num">{num}</div>
      <div className="lbl">{lbl}</div>
      {sub && <div className="stat-sub">{sub}</div>}
    </div>
  );
}

function StatusPill({ status }) {
  return <span className={`status-pill st-${status || 'new'}`}>{status || 'new'}</span>;
}

function Bars({ data, colorA = 'var(--rose)', colorB = 'var(--brand)' }) {
  const max = Math.max(1, ...data.map(d => d.count));
  const ticks = [max, Math.ceil(max / 2), 0];
  return (
    <div style={{ display: 'flex', gap: 10 }}>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: 120, fontSize: 10, color: 'rgba(255,255,255,.45)', textAlign: 'right', minWidth: 30, paddingTop: 2, paddingBottom: 26, boxSizing: 'border-box' }}>
        {ticks.map(t => <span key={t}>{t}</span>)}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="mini-bars" style={{ position: 'relative' }}>
          {[0, 50, 100].map(p => (
            <div key={p} style={{ position: 'absolute', left: 0, right: 0, bottom: `${p}%`, borderTop: '1px dashed rgba(255,255,255,.12)', pointerEvents: 'none' }} />
          ))}
          {data.map(d => (
            <div key={d.label} className="bar" style={{ height: `${Math.max(4, (d.count / max) * 100)}%`, background: `linear-gradient(180deg, ${colorA}, ${colorB})`, position: 'relative', zIndex: 1 }} title={`${d.label}: ${d.count}`}>
              {d.count > 0 && (d.count / max) * 100 > 18 && <span style={{ position: 'absolute', top: 4, left: '50%', transform: 'translateX(-50%)', fontSize: 9, fontWeight: 700, color: 'rgba(255,255,255,.9)' }}>{d.count}</span>}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'rgba(255,255,255,.4)', marginTop: 8 }}>
          <span>{data[0]?.label}</span><span>{data[data.length - 1]?.label}</span>
        </div>
      </div>
    </div>
  );
}

function LeadDetail({ lead, onClose, onSaveStatus, onSaveNote, onDelete }) {
  const [status, setStatus] = useState(lead.status || 'new');
  const [note, setNote] = useState(lead.note || '');
  const [confirmDel, setConfirmDel] = useState(false);

  useEffect(() => { setStatus(lead.status || 'new'); setNote(lead.note || ''); setConfirmDel(false); }, [lead.id]);

  const copy = t => navigator.clipboard?.writeText(t).catch(() => {});

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-shell" style={{ maxWidth: 600 }} onClick={e => e.stopPropagation()}>
        <div className="modal-card">
          <button className="modal-close" onClick={onClose}>✕</button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <span className="eyebrow">Lead</span>
            <StatusPill status={status} />
            <span className={`type-badge ${lead.context === 'career' ? 'career' : 'project'}`}>{lead.context === 'career' ? 'Application' : 'Project'}</span>
            {lead.job_title && <span className="chip">Applying: {lead.job_title}</span>}
          </div>
          <h2 style={{ margin: '10px 0 4px' }}>{lead.name}</h2>
          <p style={{ color: 'var(--ink-soft)', fontSize: 14 }}>{new Date(lead.created_at).toLocaleString()}</p>

          <div className="admin-input" style={{ marginTop: 18 }}>
            <label>Pipeline status</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {LEAD_STATUSES.map(s => (
                <button key={s} className={`admin-chip ${status === s ? 'on' : ''}`} onClick={() => { setStatus(s); onSaveStatus(lead.id, s); }}>{s}</button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gap: 12, marginTop: 8, fontSize: 14 }}>
            {[['Wants', lead.service], ['Applying for', lead.job_title], ['Skills', lead.skills], ['Experience', lead.experience], ['Resume / portfolio', lead.resume_link && <a href={lead.resume_link} target="_blank" rel="noreferrer" style={{ color: 'var(--rose)' }}>{lead.resume_link}</a>], ['Category', lead.category], ['Subcategory', lead.subcategory], ['Other', lead.other_text], ['Email', lead.email], ['Mobile', lead.mobile], ['Address', lead.address], ['Message', lead.message]].filter(([, v]) => v).map(([k, v]) => (
              <div key={k} style={{ padding: '12px 14px', background: 'var(--bg)', borderRadius: 12, border: '1px solid var(--line)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-faint)' }}>{k}</div>
                  {k === 'Mobile' && <button className="lead-detail" onClick={() => copy(v)}>copy</button>}
                  {k === 'Email' && <button className="lead-detail" onClick={() => copy(v)}>copy</button>}
                </div>
                <div style={{ marginTop: 3, color: 'var(--ink)', wordBreak: 'break-word' }}>{v}</div>
              </div>
            ))}
          </div>

          <div className="admin-input" style={{ marginTop: 16 }}>
            <label>Internal note</label>
            <textarea rows={2} value={note} onChange={e => setNote(e.target.value)} placeholder="Follow-ups, quotes, context…" />
            <button className="btn btn-ghost btn-sm" style={{ marginTop: 8 }} onClick={() => onSaveNote(lead.id, note)}>Save note</button>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap', alignItems: 'center' }}>
            {lead.mobile && (
              <>
                <a className="btn btn-primary" href={`https://wa.me/${String(lead.mobile).replace(/\D/g, '').replace(/^0/, '91')}`} target="_blank" rel="noreferrer">WhatsApp</a>
                <a className="btn btn-ghost" href={`tel:${lead.mobile}`}>Call</a>
              </>
            )}
            {lead.email && <a className="btn btn-ghost" href={`mailto:${lead.email}`}>Email</a>}
            <span style={{ flex: 1 }} />
            {confirmDel ? (
              <>
                <button className="btn btn-ghost" style={{ color: '#ff8a80' }} onClick={() => onDelete(lead.id)}>Confirm delete</button>
                <button className="btn btn-ghost" onClick={() => setConfirmDel(false)}>Keep</button>
              </>
            ) : (
              <button className="btn btn-ghost" style={{ color: '#ff8a80' }} onClick={() => setConfirmDel(true)}>Delete lead</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Admin() {
  const [authed, setAuthed] = useState(isAuthed());
  const [tab, setTab] = useState('overview');
  const [leads, setLeads] = useState([]);
  const [events, setEvents] = useState([]);
  const [works, setWorks] = useState([]);
  const [presenceOnline, setPresenceOnline] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [openLead, setOpenLead] = useState(null);
  const [toast, setToast] = useState(null);
  const seenLeads = useRef(new Set());
  const [leadQuery, setLeadQuery] = useState('');
  const [leadStatus, setLeadStatus] = useState('all');
  const [appQuery, setAppQuery] = useState('');
  const [appStatus, setAppStatus] = useState('all');
  const [jobForm, setJobForm] = useState(emptyJob);
  const [editingJob, setEditingJob] = useState(null);
  const [jobMsg, setJobMsg] = useState('');
  const [workForm, setWorkForm] = useState(emptyWork);
  const [editingWork, setEditingWork] = useState(null);
  const [workMsg, setWorkMsg] = useState('');

  const flash = msg => { setToast(msg); setTimeout(() => setToast(null), 4000); };

  const load = useCallback(async () => {
    const [l, e, w, j] = await Promise.all([db.fetchLeads(), db.fetchEvents(), db.fetchWorks(), db.fetchJobs()]);
    return { l, e, w, j };
  }, []);

  const refresh = useCallback(async key => {
    const { l, e, w, j } = await load();
    setLeads(l); setEvents(e); setWorks(w); setJobs(j);
    return { l, e, w, j };
  }, [load]);

  useEffect(() => {
    if (!authed) return;
    load().then(({ l, e, w, j }) => { setLeads(l); setEvents(e); setWorks(w); setJobs(j); });
    const t = setInterval(async () => {
      const { l, e, w, j } = await load();
      const fresh = l.filter(x => !seenLeads.current.has(x.id));
      if (seenLeads.current.size && fresh.length) {
        flash(`New lead: ${fresh[0].name} — ${fresh[0].service || fresh[0].job_title || ''}`);
        if (Notification.permission === 'granted') new Notification('New Rubra lead', { body: `${fresh[0].name} — ${fresh[0].service || fresh[0].job_title || ''}` });
      }
      l.forEach(x => seenLeads.current.add(x.id));
      setLeads(l); setEvents(e); setWorks(w); setJobs(j);
    }, 10000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authed, load]);

  /* ---------- realtime: live updates straight from Supabase ---------- */
  useEffect(() => {
    if (!authed || !supabase) return;
    const upsert = setter => payload => {
      if (payload.eventType === 'DELETE') {
        setter(list => list.filter(r => String(r.id) !== String(payload.old?.id)));
        return;
      }
      const row = payload.new;
      if (!row) return;
      setter(list => {
        const i = list.findIndex(r => String(r.id) === String(row.id));
        if (i === -1) return [row, ...list];
        const copy = [...list];
        copy[i] = { ...copy[i], ...row };
        return copy;
      });
    };
    const onLead = payload => {
      upsert(setLeads)(payload);
      if (payload.eventType === 'INSERT') flash(`New lead: ${payload.new?.name || 'Someone'} — ${payload.new?.service || payload.new?.job_title || ''}`);
    };
    const ch = supabase.channel('admin-live')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'events' }, p => {
        if (p.eventType === 'INSERT' && p.new) setEvents(ev => [p.new, ...ev].slice(0, 5000));
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'leads' }, onLead)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'works' }, upsert(setWorks))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'jobs' }, upsert(setJobs))
      .subscribe();

    /* live presence — exact count of connected visitors right now */
    const presence = supabase.channel('rubra-online');
    presence.on('presence', { event: 'sync' }, () => {
      const vids = new Set();
      Object.values(presence.presenceState()).forEach(states =>
        states.forEach(p => {
          if (p?.vid && typeof p.host === 'string' && p.host.endsWith('rubrastudios.site')) vids.add(p.vid);
        })
      );
      setPresenceOnline(vids.size);
    }).subscribe();

    return () => { supabase.removeChannel(ch); supabase.removeChannel(presence); };
  }, [authed]);

  useEffect(() => {
    if (authed && Notification.permission === 'default') Notification.requestPermission();
  }, [authed]);

  /* ---------- analytics: unique humans only (bots filtered at track time + here) ---------- */
  const humanEvents = useMemo(() => events.filter(e => !isBotUA(e.ua)), [events]);

  const stats = useMemo(() => {
    const now = Date.now();
    const day = 864e5;
    const views = humanEvents.filter(e => e.type === 'page_view');
    const sidsOf = list => new Set(list.map(v => v.sid).filter(Boolean));
    const todayStart = new Date(); todayStart.setHours(0, 0, 0, 0);
    const monthStart = new Date(); monthStart.setDate(1); monthStart.setHours(0, 0, 0, 0);
    const yStart = todayStart.getTime() - day;
    const inRange = (ts, a, b) => ts >= a && ts < b;
    const todaySids = sidsOf(views.filter(v => inRange(v.ts ?? 0, todayStart.getTime(), Infinity)));
    const monthSids = sidsOf(views.filter(v => inRange(v.ts ?? 0, monthStart.getTime(), Infinity)));
    const ySids = sidsOf(views.filter(v => inRange(v.ts ?? 0, yStart, todayStart.getTime())));
    /* live presence count when the realtime channel is connected,
       otherwise fall back to heartbeat events on the real domain only */
    const heartbeatOnline = new Set(humanEvents.filter(e =>
      e.type === 'heartbeat' && now - (e.ts ?? 0) < 60e3 &&
      typeof e.host === 'string' && e.host.endsWith('rubrastudios.site')
    ).map(e => e.sid)).size;
    const online = presenceOnline ?? heartbeatOnline;
    const series = days => Array.from({ length: 14 }, (_, i) => {
      const d = new Date(now - (13 - i) * day);
      const key = dayKey(d.getTime());
      return { label: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }), key, count: days.filter(x => dayKey(x) === key).length };
    });
    const viewsDays = views.map(v => v.ts);
    const leadsDays = leads.map(l => new Date(l.created_at).getTime());
    const topPages = {};
    views.forEach(v => { const p = v.path || '/'; topPages[p] = (topPages[p] || 0) + 1; });
    const devices = { mobile: 0, desktop: 0 };
    views.forEach(v => { devices[v.mobile ? 'mobile' : 'desktop']++; });
    const refs = {};
    views.forEach(v => { const r = v.referrer; if (r) { try { const h = new URL(r).hostname; refs[h] = (refs[h] || 0) + 1; } catch {} } });
    const topServices = {};
    leads.forEach(l => { const s = (l.service || l.job_title || 'other').split(' · ')[0]; topServices[s] = (topServices[s] || 0) + 1; });
    const statusCounts = {};
    leads.forEach(l => { const s = l.status || 'new'; statusCounts[s] = (statusCounts[s] || 0) + 1; });
    return {
      total: leads.length,
      month: leads.filter(l => now - new Date(l.created_at).getTime() < 30 * day).length,
      online,
      todayViews: views.filter(v => v.ts >= todayStart.getTime()).length,
      todayVisitors: todaySids.size,
      yVisitors: ySids.size,
      monthVisitors: monthSids.size,
      totalViews: views.length,
      totalVisitors: sidsOf(views).size,
      viewSeries: series(viewsDays),
      leadSeries: series(leadsDays),
      topPages: Object.entries(topPages).sort((a, b) => b[1] - a[1]).slice(0, 6),
      devices,
      refs: Object.entries(refs).sort((a, b) => b[1] - a[1]).slice(0, 5),
      topServices: Object.entries(topServices).sort((a, b) => b[1] - a[1]).slice(0, 6),
      statusCounts,
      openJobs: jobs.filter(j => (j.status || 'open') === 'open').length,
    };
  }, [leads, humanEvents, jobs, presenceOnline]);

  /* ---------- lead actions ---------- */
  const saveLeadStatus = async (id, status) => {
    await db.updateLead(id, { status });
    setLeads(ls => ls.map(l => String(l.id) === String(id) ? { ...l, status } : l));
    setOpenLead(l => l && String(l.id) === String(id) ? { ...l, status } : l);
  };
  const saveLeadNote = async (id, note) => {
    await db.updateLead(id, { note });
    setLeads(ls => ls.map(l => String(l.id) === String(id) ? { ...l, note } : l));
    setOpenLead(l => l && String(l.id) === String(id) ? { ...l, note } : l);
    flash('Note saved.');
  };
  const deleteLead = async id => {
    await db.deleteLead(id);
    setLeads(ls => ls.filter(l => String(l.id) !== String(id)));
    setOpenLead(null);
    flash('Lead deleted.');
  };

  const projectLeads = useMemo(() => leads.filter(l => l.context !== 'career'), [leads]);
  const careerLeads = useMemo(() => leads.filter(l => l.context === 'career'), [leads]);

  const filterLeads = useCallback((list, q, status) => {
    const needle = q.trim().toLowerCase();
    return list.filter(l => {
      if (status !== 'all' && (l.status || 'new') !== status) return false;
      if (!needle) return true;
      return [l.name, l.email, l.mobile, l.service, l.job_title, l.skills, l.message].some(v => String(v || '').toLowerCase().includes(needle));
    });
  }, []);

  const filteredProjects = useMemo(() => filterLeads(projectLeads, leadQuery, leadStatus), [filterLeads, projectLeads, leadQuery, leadStatus]);
  const filteredApps = useMemo(() => filterLeads(careerLeads, appQuery, appStatus), [filterLeads, careerLeads, appQuery, appStatus]);

  const countStatus = (list, s) => list.filter(l => (l.status || 'new') === s).length;

  /* ---------- job actions ---------- */
  const saveJob = async e => {
    e.preventDefault();
    if (!jobForm.title.trim()) return;
    const payload = { ...jobForm, title: jobForm.title.trim(), location: jobForm.location.trim() || 'Remote' };
    if (editingJob) {
      await db.updateJob(editingJob, payload);
      setJobMsg('Role updated.');
    } else {
      await db.insertJob({ id: 'job-' + Date.now(), ...payload });
      setJobMsg('Role published — live on /work-with-us now.');
    }
    setJobs(await db.fetchJobs());
    setJobForm(emptyJob); setEditingJob(null);
    setTimeout(() => setJobMsg(''), 4000);
  };
  const editJob = j => {
    setEditingJob(j.id);
    setJobForm({ title: j.title || '', location: j.location || 'Remote', job_type: j.job_type || 'Full-time', comp_type: j.comp_type || 'Fixed salary', comp_details: j.comp_details || '', description: j.description || '', requirements: j.requirements || '', status: j.status || 'open' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const toggleJob = async j => {
    const status = (j.status || 'open') === 'open' ? 'closed' : 'open';
    await db.updateJob(j.id, { status });
    setJobs(js => js.map(x => String(x.id) === String(j.id) ? { ...x, status } : x));
  };
  const deleteJob = async id => {
    await db.deleteJob(id);
    setJobs(js => js.filter(x => String(x.id) !== String(id)));
    flash('Role deleted.');
  };

  /* ---------- work actions ---------- */
  const saveWork = async e => {
    e.preventDefault();
    if (!workForm.title.trim()) return;
    const payload = {
      title: workForm.title.trim(),
      category: workForm.category,
      description: workForm.description.trim() || 'Added from the studio dashboard.',
      image: workForm.image.trim() || 'https://picsum.photos/800/500',
      link: workForm.link.trim() || '#',
      external: /^https?:/.test(workForm.link),
      tags: workForm.tags.split(',').map(t => t.trim()).filter(Boolean),
      year: String(new Date().getFullYear()),
    };
    if (editingWork) {
      await db.updateWork(editingWork, payload);
      setWorkMsg('Work updated.');
    } else {
      await db.insertWork({ id: 'w-' + Date.now(), ...payload });
      setWorkMsg('Work published — it\'s live on /work now.');
    }
    setWorks(await db.fetchWorks());
    setWorkForm(emptyWork); setEditingWork(null);
    setTimeout(() => setWorkMsg(''), 4000);
  };
  const editWork = w => {
    setEditingWork(w.id);
    setWorkForm({ title: w.title || '', category: w.category || 'Web Development', description: w.description ?? w.desc ?? '', link: w.link || '', image: w.image || '', tags: (w.tags || []).join(', '), featured: !!w.featured });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const deleteWork = async id => {
    await db.deleteWork(id);
    setWorks(ws => ws.filter(w => String(w.id) !== String(id)));
    flash('Work deleted.');
  };

  if (!authed) return <AdminLogin onLogin={() => setAuthed(true)} />;

  const nav = [
    ['overview', 'Overview'],
    ['leads', `Leads (${projectLeads.length})`],
    ['apps', `Applications (${careerLeads.length})`],
    ['roles', `Open Roles (${stats.openJobs})`],
    ['works', 'Work'],
    ['activity', 'Activity'],
  ];

  return (
    <div className="admin-wrap">
      <div className="admin-shell">
        <aside className="admin-side">
          <img src="/assets/rubra-mark.png.png" alt="Rubra" />
          <nav style={{ marginTop: 22 }}>
            {nav.map(([k, l]) => (
              <a key={k} href="#" className={tab === k ? 'on' : ''} onClick={e => { e.preventDefault(); setTab(k); }}>{l}</a>
            ))}
          </nav>
          <a href="#" className="logout" style={{ color: 'rgba(255,255,255,.5)' }} onClick={e => { e.preventDefault(); logout(); setAuthed(false); }}>Sign out</a>
        </aside>

        <main className="admin-main">
          {/* ================= OVERVIEW ================= */}
          {tab === 'overview' && (
            <>
              <h1 style={{ color: '#fff', fontSize: 26, marginBottom: 22 }}>Dashboard</h1>
              <div className="stat-grid">
                <Stat num={stats.todayVisitors} lbl="Visitors today" sub={`${stats.todayViews} page views · ${stats.yVisitors} yesterday`} />
                <Stat num={stats.monthVisitors} lbl="Visitors this month" sub={`${stats.month} new leads`} />
                <Stat num={stats.online} lbl="Online now" sub="active in last 5 min" />
                <Stat num={stats.totalVisitors} lbl="All-time visitors" sub={`${stats.totalViews} total views`} />
              </div>
              <div className="admin-grid-2">
                <div className="panel">
                  <h3>Page views — last 14 days</h3>
                  <Bars data={stats.viewSeries} />
                </div>
                <div className="panel">
                  <h3>Leads — last 14 days</h3>
                  <Bars data={stats.leadSeries} colorA="#ff8a80" colorB="#ff1f1f" />
                </div>
              </div>
              <div className="admin-grid-2">
                <div className="panel">
                  <h3>Top pages</h3>
                  {stats.topPages.map(([p, c]) => (
                    <div key={p} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,.06)', fontSize: 14 }}>
                      <span style={{ color: 'rgba(255,255,255,.8)' }}>{p}</span>
                      <strong style={{ color: '#fff' }}>{c}</strong>
                    </div>
                  ))}
                  {!stats.topPages.length && <p style={{ color: 'rgba(255,255,255,.4)', fontSize: 14 }}>No views tracked yet.</p>}
                </div>
                <div>
                  <div className="panel">
                    <h3>Devices</h3>
                    <div className="kv-row"><span>Mobile</span><strong>{stats.devices.mobile}</strong></div>
                    <div className="kv-row"><span>Desktop / other</span><strong>{stats.devices.desktop}</strong></div>
                    <div className="kv-row"><span>Total views</span><strong>{stats.totalViews}</strong></div>
                  </div>
                  <div className="panel">
                    <h3>Lead sources</h3>
                    {stats.topServices.map(([s, c]) => (
                      <div key={s} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,.06)', fontSize: 14 }}>
                        <span style={{ color: 'rgba(255,255,255,.8)' }}>{s}</span>
                        <strong style={{ color: '#fff' }}>{c}</strong>
                      </div>
                    ))}
                    {!stats.topServices.length && <p style={{ color: 'rgba(255,255,255,.4)', fontSize: 14 }}>No leads yet.</p>}
                  </div>
                </div>
              </div>
              <div className="admin-grid-2">
                <div className="panel">
                  <h3>Referrers</h3>
                  {stats.refs.map(([h, c]) => (
                    <div key={h} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,.06)', fontSize: 14 }}>
                      <span style={{ color: 'rgba(255,255,255,.8)' }}>{h}</span>
                      <strong style={{ color: '#fff' }}>{c}</strong>
                    </div>
                  ))}
                  {!stats.refs.length && <p style={{ color: 'rgba(255,255,255,.4)', fontSize: 14 }}>All traffic is direct so far.</p>}
                </div>
                <div className="panel">
                  <h3>Pipeline</h3>
                  {LEAD_STATUSES.map(s => (
                    <div key={s} className="kv-row">
                      <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><StatusPill status={s} /></span>
                      <strong>{stats.statusCounts[s] || 0}</strong>
                    </div>
                  ))}
                </div>
              </div>
              <div className="panel">
                <h3>Latest leads</h3>
                <LeadsTable leads={leads.slice(0, 5)} onOpen={setOpenLead} />
              </div>
            </>
          )}

          {/* ================= LEADS (project inquiries) ================= */}
          {tab === 'leads' && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap', marginBottom: 18 }}>
                <h1 style={{ color: '#fff', fontSize: 26, margin: 0 }}>Leads</h1>
                <input
                  value={leadQuery}
                  onChange={e => setLeadQuery(e.target.value)}
                  placeholder="Search name, email, phone, service…"
                  style={{ flex: '1 1 260px', maxWidth: 380, padding: '11px 16px', borderRadius: 12, border: '1px solid rgba(255,255,255,.14)', background: 'rgba(255,255,255,.05)', color: '#fff', fontSize: 14 }}
                />
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
                {['all', ...LEAD_STATUSES].map(s => (
                  <button key={s} className={`admin-chip ${leadStatus === s ? 'on' : ''}`} onClick={() => setLeadStatus(s)}>
                    {s === 'all' ? `All (${projectLeads.length})` : `${s} (${countStatus(projectLeads, s)})`}
                  </button>
                ))}
              </div>
              <div className="panel" style={{ padding: 0, overflowX: 'auto' }}>
                <table className="leads-table">
                  <thead><tr><th>Date</th><th>Name</th><th>Status</th><th>Wants</th><th>Mobile</th><th></th></tr></thead>
                  <tbody>
                    {filteredProjects.map(l => (
                      <tr key={l.id}>
                        <td style={{ whiteSpace: 'nowrap' }}>{fmt(new Date(l.created_at).getTime())}</td>
                        <td>{l.name}</td>
                        <td><StatusPill status={l.status} /></td>
                        <td style={{ maxWidth: 240 }}>{l.service || '—'}</td>
                        <td style={{ whiteSpace: 'nowrap' }}>{l.mobile || '—'}</td>
                        <td><button className="lead-detail" onClick={() => setOpenLead(l)}>View</button></td>
                      </tr>
                    ))}
                    {!filteredProjects.length && <tr><td colSpan={6} style={{ textAlign: 'center', color: 'rgba(255,255,255,.4)', padding: 30 }}>No leads match — share your site to get some.</td></tr>}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* ================= APPLICATIONS (careers) ================= */}
          {tab === 'apps' && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap', marginBottom: 18 }}>
                <h1 style={{ color: '#fff', fontSize: 26, margin: 0 }}>Applications</h1>
                <input
                  value={appQuery}
                  onChange={e => setAppQuery(e.target.value)}
                  placeholder="Search name, role, skills, phone…"
                  style={{ flex: '1 1 260px', maxWidth: 380, padding: '11px 16px', borderRadius: 12, border: '1px solid rgba(255,255,255,.14)', background: 'rgba(255,255,255,.05)', color: '#fff', fontSize: 14 }}
                />
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
                {['all', ...LEAD_STATUSES].map(s => (
                  <button key={s} className={`admin-chip ${appStatus === s ? 'on' : ''}`} onClick={() => setAppStatus(s)}>
                    {s === 'all' ? `All (${careerLeads.length})` : `${s} (${countStatus(careerLeads, s)})`}
                  </button>
                ))}
              </div>
              <div className="panel" style={{ padding: 0, overflowX: 'auto' }}>
                <table className="leads-table">
                  <thead><tr><th>Date</th><th>Name</th><th>Role</th><th>Skills</th><th>Status</th><th>Mobile</th><th></th></tr></thead>
                  <tbody>
                    {filteredApps.map(l => (
                      <tr key={l.id}>
                        <td style={{ whiteSpace: 'nowrap' }}>{fmt(new Date(l.created_at).getTime())}</td>
                        <td>{l.name}</td>
                        <td style={{ whiteSpace: 'nowrap' }}>{l.job_title || 'General'}</td>
                        <td style={{ maxWidth: 280 }}>{l.skills || '—'}</td>
                        <td><StatusPill status={l.status} /></td>
                        <td style={{ whiteSpace: 'nowrap' }}>{l.mobile || '—'}</td>
                        <td><button className="lead-detail" onClick={() => setOpenLead(l)}>View</button></td>
                      </tr>
                    ))}
                    {!filteredApps.length && <tr><td colSpan={7} style={{ textAlign: 'center', color: 'rgba(255,255,255,.4)', padding: 30 }}>No applications yet — share the careers page to get some.</td></tr>}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* ================= OPEN ROLES ================= */}
          {tab === 'roles' && (
            <>
              <h1 style={{ color: '#fff', fontSize: 26, marginBottom: 18 }}>{editingJob ? 'Edit role' : 'Post an opening'}</h1>
              <div className="panel">
                <p style={{ color: 'rgba(255,255,255,.5)', fontSize: 13, marginBottom: 16 }}>
                  Published roles appear on the <strong style={{ color: '#fff' }}>/work-with-us</strong> careers page. Close a role to hide it — applicants still reach you through the general form.
                </p>
                <form onSubmit={saveJob}>
                  <div className="admin-grid-2">
                    <div className="admin-input"><label>Job title *</label><input value={jobForm.title} onChange={e => setJobForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g. React Developer" required /></div>
                    <div className="admin-input"><label>Location</label><input value={jobForm.location} onChange={e => setJobForm(f => ({ ...f, location: e.target.value }))} placeholder="Remote / Srinagar / Delhi…" /></div>
                    <div className="admin-input"><label>Employment type</label>
                      <select value={jobForm.job_type} onChange={e => setJobForm(f => ({ ...f, job_type: e.target.value }))}>
                        {JOB_TYPES.map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="admin-input"><label>Pay model</label>
                      <select value={jobForm.comp_type} onChange={e => setJobForm(f => ({ ...f, comp_type: e.target.value }))}>
                        {COMP_TYPES.map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="admin-input"><label>Pay details <span style={{ color: 'rgba(255,255,255,.35)' }}>(shown publicly — e.g. "₹40–60k/mo", "10% commission", "₹800/hour")</span></label>
                    <input value={jobForm.comp_details} onChange={e => setJobForm(f => ({ ...f, comp_details: e.target.value }))} placeholder="What's the compensation?" /></div>
                  <div className="admin-input"><label>Description</label><textarea rows={3} value={jobForm.description} onChange={e => setJobForm(f => ({ ...f, description: e.target.value }))} placeholder="What will they do? Sell the role." /></div>
                  <div className="admin-input"><label>Requirements / what you need</label><textarea rows={2} value={jobForm.requirements} onChange={e => setJobForm(f => ({ ...f, requirements: e.target.value }))} placeholder="Skills, experience, portfolio links…" /></div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: 'rgba(255,255,255,.75)', marginBottom: 16, cursor: 'pointer' }}>
                    <input type="checkbox" checked={jobForm.status === 'open'} onChange={e => setJobForm(f => ({ ...f, status: e.target.checked ? 'open' : 'closed' }))} style={{ width: 16, height: 16, accentColor: 'var(--brand)' }} />
                    Open for applications
                  </label>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                    <button className="btn" type="submit" style={{ background: 'var(--brand)' }}>{editingJob ? 'Save changes' : 'Publish role'}</button>
                    {editingJob && <button className="btn btn-ghost" type="button" onClick={() => { setEditingJob(null); setJobForm(emptyJob); }}>Cancel edit</button>}
                    {jobMsg && <span style={{ color: '#7ee2a8', fontSize: 13 }}>{jobMsg}</span>}
                  </div>
                </form>
              </div>

              <div className="panel">
                <h3>All roles ({jobs.length})</h3>
                {jobs.map(j => (
                  <div key={j.id} className="admin-row">
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                        <strong style={{ color: '#fff', fontSize: 14.5 }}>{j.title}</strong>
                        <span className={`status-pill ${j.status === 'open' ? 'st-open' : 'st-closed'}`}>{j.status || 'open'}</span>
                      </div>
                      <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,.5)', marginTop: 4 }}>
                        {[j.location, j.job_type, j.comp_type].filter(Boolean).join(' · ')}
                        {j.comp_details ? ` — ${j.comp_details}` : ''}
                      </div>
                      {j.description && <div style={{ fontSize: 13, color: 'rgba(255,255,255,.65)', marginTop: 6 }}>{j.description}</div>}
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexShrink: 0, flexWrap: 'wrap' }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => toggleJob(j)}>{(j.status || 'open') === 'open' ? 'Close' : 'Reopen'}</button>
                      <button className="btn btn-ghost btn-sm" onClick={() => editJob(j)}>Edit</button>
                      <button className="btn btn-ghost btn-sm" style={{ color: '#ff8a80' }} onClick={() => deleteJob(j.id)}>Delete</button>
                    </div>
                  </div>
                ))}
                {!jobs.length && <p style={{ color: 'rgba(255,255,255,.4)', fontSize: 14 }}>No roles yet — post your first opening above. The careers page will show a "no openings" state until you do.</p>}
              </div>
            </>
          )}

          {/* ================= WORK ================= */}
          {tab === 'works' && (
            <>
              <h1 style={{ color: '#fff', fontSize: 26, marginBottom: 18 }}>{editingWork ? 'Edit work' : 'Publish work'}</h1>
              <div className="panel">
                <p style={{ color: 'rgba(255,255,255,.5)', fontSize: 13, marginBottom: 16 }}>Published items appear on the <strong style={{ color: '#fff' }}>/work</strong> page immediately, alongside the built-in portfolio.</p>
                <form onSubmit={saveWork}>
                  <div className="admin-input"><label>Title</label><input value={workForm.title} onChange={e => setWorkForm(f => ({ ...f, title: e.target.value }))} placeholder="Project name" required /></div>
                  <div className="admin-input"><label>Category</label>
                    <select value={workForm.category} onChange={e => setWorkForm(f => ({ ...f, category: e.target.value }))}>
                      {WORK_CATEGORIES.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="admin-input"><label>Description</label><textarea rows={3} value={workForm.description} onChange={e => setWorkForm(f => ({ ...f, description: e.target.value }))} placeholder="What was it, what did it do?" /></div>
                  <div className="admin-input"><label>Image URL</label><input value={workForm.image} onChange={e => setWorkForm(f => ({ ...f, image: e.target.value }))} placeholder="https://… (screenshot)" /></div>
                  <div className="admin-input"><label>Link</label><input value={workForm.link} onChange={e => setWorkForm(f => ({ ...f, link: e.target.value }))} placeholder="https://… or /worklink" /></div>
                  <div className="admin-input"><label>Tags (comma separated)</label><input value={workForm.tags} onChange={e => setWorkForm(f => ({ ...f, tags: e.target.value }))} placeholder="React, Branding" /></div>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                    <button className="btn" type="submit" style={{ background: 'var(--brand)' }}>{editingWork ? 'Save changes' : 'Publish work'}</button>
                    {editingWork && <button className="btn btn-ghost" type="button" onClick={() => { setEditingWork(null); setWorkForm(emptyWork); }}>Cancel edit</button>}
                    {workMsg && <span style={{ color: '#7ee2a8', fontSize: 13 }}>{workMsg}</span>}
                  </div>
                </form>
              </div>
              <div className="panel">
                <h3>Published ({works.length})</h3>
                {works.map(w => (
                  <div key={w.id} className="admin-row">
                    <div style={{ minWidth: 0 }}>
                      <strong style={{ color: 'rgba(255,255,255,.9)', fontSize: 14 }}>{w.title}</strong>
                      <span style={{ color: 'rgba(255,255,255,.4)', fontSize: 12.5 }}> · {w.category}</span>
                      <div style={{ fontSize: 12, color: 'rgba(255,255,255,.4)', marginTop: 3 }}>{w.created_at ? fmt(new Date(w.created_at).getTime()) : ''}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => editWork(w)}>Edit</button>
                      <button className="btn btn-ghost btn-sm" style={{ color: '#ff8a80' }} onClick={() => deleteWork(w.id)}>Delete</button>
                    </div>
                  </div>
                ))}
                {!works.length && <p style={{ color: 'rgba(255,255,255,.4)', fontSize: 14 }}>Nothing added yet — built-in portfolio pieces show on the site regardless.</p>}
              </div>
            </>
          )}

          {/* ================= ACTIVITY ================= */}
          {tab === 'activity' && (
            <>
              <h1 style={{ color: '#fff', fontSize: 26, marginBottom: 22 }}>Activity</h1>
              <div className="panel">
                <h3>Recent events ({humanEvents.length})</h3>
                <div style={{ maxHeight: 560, overflowY: 'auto' }}>
                  {humanEvents.slice(0, 300).map((e, i) => (
                    <div key={i} style={{ display: 'flex', gap: 14, padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,.05)', fontSize: 13, alignItems: 'baseline' }}>
                      <span style={{ color: 'rgba(255,255,255,.4)', whiteSpace: 'nowrap', fontSize: 12 }}>{fmt(e.ts ?? 0)}</span>
                      <span style={{ color: e.type === 'lead_submit' ? '#ff8a80' : 'rgba(255,255,255,.75)' }}>
                        {e.type === 'page_view' ? `viewed ${e.path}` : e.type === 'lead_submit' ? `LEAD — ${e.meta?.service ?? e.meta?.job_title ?? ''}` : e.name}
                      </span>
                      <span style={{ color: 'rgba(255,255,255,.35)', marginLeft: 'auto', fontSize: 11, whiteSpace: 'nowrap' }}>{e.sid?.slice(0, 8)}</span>
                    </div>
                  ))}
                  {!humanEvents.length && <p style={{ color: 'rgba(255,255,255,.4)', fontSize: 14 }}>No activity tracked yet.</p>}
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      {openLead && (
        <LeadDetail
          lead={openLead}
          onClose={() => setOpenLead(null)}
          onSaveStatus={saveLeadStatus}
          onSaveNote={saveLeadNote}
          onDelete={deleteLead}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

function LeadsTable({ leads, onOpen }) {
  return (
    <table className="leads-table">
      <thead><tr><th>Date</th><th>Name</th><th>Type</th><th>Wants</th><th></th></tr></thead>
      <tbody>
        {leads.map(l => (
          <tr key={l.id}>
            <td style={{ whiteSpace: 'nowrap' }}>{fmt(new Date(l.created_at).getTime())}</td>
            <td>{l.name}</td>
            <td><span className={`type-badge ${l.context === 'career' ? 'career' : 'project'}`}>{l.context === 'career' ? 'Application' : 'Project'}</span></td>
            <td style={{ maxWidth: 300 }}>{l.service || l.job_title || '—'}</td>
            <td><button className="lead-detail" onClick={() => onOpen(l)}>View</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
