import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabaseEnabled = Boolean(url && key);

export const supabase = supabaseEnabled
  ? createClient(url, key, { auth: { persistSession: true } })
  : null;

/* ---------- localStorage fallback so the site works before Supabase is connected ---------- */
const LS = {
  leads: 'rubra_leads',
  works: 'rubra_works',
  jobs: 'rubra_jobs',
  events: 'rubra_events',
  session: 'rubra_session',
};

const read = (k, fb) => {
  try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch { return fb; }
};
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

/* merge remote rows with any localStorage fallback rows so nothing written during
   a failed request silently disappears */
const mergeRows = (...lists) => {
  const seen = new Set();
  const out = [];
  for (const r of lists.flat()) {
    const k = String(r?.id);
    if (r && !seen.has(k)) { seen.add(k); out.push(r); }
  }
  return out;
};

export const db = {
  async insertLead(lead) {
    if (supabase) {
      const { error } = await supabase.from('leads').insert(lead);
      if (!error) return { ok: true };
    }
    const rows = read(LS.leads, []);
    rows.unshift({ id: crypto.randomUUID?.() ?? String(Date.now()), created_at: new Date().toISOString(), ...lead });
    write(LS.leads, rows.slice(0, 500));
    return { ok: true };
  },
  async insertWork(work) {
    if (supabase) {
      const { error } = await supabase.from('works').insert(work);
      if (!error) return { ok: true };
    }
    const rows = read(LS.works, []);
    rows.unshift({ id: crypto.randomUUID?.() ?? String(Date.now()), created_at: new Date().toISOString(), ...work });
    write(LS.works, rows);
    return { ok: true };
  },
  async updateLead(id, patch) {
    if (supabase) {
      const { error } = await supabase.from('leads').update(patch).eq('id', id);
      if (!error) return { ok: true };
    }
    const rows = read(LS.leads, []).map(r => (String(r.id) === String(id) ? { ...r, ...patch } : r));
    write(LS.leads, rows);
    return { ok: true };
  },
  async deleteLead(id) {
    if (supabase) {
      const { error } = await supabase.from('leads').delete().eq('id', id);
      if (!error) return { ok: true };
    }
    write(LS.leads, read(LS.leads, []).filter(r => String(r.id) !== String(id)));
    return { ok: true };
  },
  async insertJob(job) {
    if (supabase) {
      const { error } = await supabase.from('jobs').insert(job);
      if (!error) return { ok: true };
    }
    const rows = read(LS.jobs, []);
    rows.unshift({ id: job.id ?? ('job-' + Date.now()), created_at: new Date().toISOString(), ...job });
    write(LS.jobs, rows);
    return { ok: true };
  },
  async fetchJobs() {
    let remote = [];
    if (supabase) {
      const { data } = await supabase.from('jobs').select('*').order('created_at', { ascending: false });
      remote = data || [];
    }
    return mergeRows(remote, read(LS.jobs, []));
  },
  async updateJob(id, patch) {
    if (supabase) {
      const { error } = await supabase.from('jobs').update(patch).eq('id', id);
      if (!error) return { ok: true };
    }
    write(LS.jobs, read(LS.jobs, []).map(r => (String(r.id) === String(id) ? { ...r, ...patch } : r)));
    return { ok: true };
  },
  async deleteJob(id) {
    if (supabase) {
      const { error } = await supabase.from('jobs').delete().eq('id', id);
      if (!error) return { ok: true };
    }
    write(LS.jobs, read(LS.jobs, []).filter(r => String(r.id) !== String(id)));
    return { ok: true };
  },
  async updateWork(id, patch) {
    if (supabase) {
      const { error } = await supabase.from('works').update(patch).eq('id', id);
      if (!error) return { ok: true };
    }
    write(LS.works, read(LS.works, []).map(r => (String(r.id) === String(id) ? { ...r, ...patch } : r)));
    return { ok: true };
  },
  async deleteWork(id) {
    if (supabase) {
      const { error } = await supabase.from('works').delete().eq('id', id);
      if (!error) return { ok: true };
    }
    write(LS.works, read(LS.works, []).filter(r => String(r.id) !== String(id)));
    return { ok: true };
  },
  async insertEvent(ev) {
    const row = { ts: Date.now(), ...ev };
    if (supabase) {
      supabase.from('events').insert(row).then(({ error }) => {
        /* retry without optional columns if the DB schema is behind the code */
        if (error) supabase.from('events').insert({ type: row.type, name: row.name, meta: row.meta, path: row.path, sid: row.sid, referrer: row.referrer, ua: row.ua, lang: row.lang, screen: row.screen, tz: row.tz, mobile: row.mobile, ts: row.ts }).then(() => {});
      });
      return;
    }
    const rows = read(LS.events, []);
    rows.push({ id: crypto.randomUUID?.() ?? String(Date.now()), ...row });
    if (rows.length > 5000) rows.splice(0, rows.length - 5000);
    write(LS.events, rows);
  },
  async fetchWorks() {
    let remote = [];
    if (supabase) {
      const { data } = await supabase.from('works').select('*').order('created_at', { ascending: false });
      remote = data || [];
    }
    return mergeRows(remote, read(LS.works, []));
  },
  async fetchLeads() {
    let remote = [];
    if (supabase) {
      const { data } = await supabase.from('leads').select('*').order('created_at', { ascending: false }).limit(500);
      remote = data || [];
    }
    return mergeRows(remote, read(LS.leads, []));
  },
  async fetchEvents() {
    if (supabase) {
      const since = Date.now() - 30 * 864e5;
      const { data } = await supabase.from('events').select('*').gte('ts', since).order('ts', { ascending: false }).limit(5000);
      if (data) return data;
    }
    return read(LS.events, []);
  },
};

export const ADMIN_EMAIL = 'rubra.001@gmail.com';
export const ADMIN_PASSWORD = 'Rubra@studios@123';
export const WHATSAPP_NUMBER = '919797880882';
