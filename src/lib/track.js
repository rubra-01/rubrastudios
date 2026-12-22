import { db, supabase } from './supabase.js';

/* one visitor id per browser, shared across all *.rubrastudios.site subdomains
   via a domain cookie; falls back to localStorage on other hosts (localhost, pages.dev) */
const isRubraHost = location.hostname === 'rubrastudios.site' || location.hostname.endsWith('.rubrastudios.site');
const cookieName = 'rubra_vid';
const readCookie = () => (document.cookie.match(new RegExp(`(?:^|; )${cookieName}=([^;]*)`)) || [])[1];
let sessionId = readCookie() || localStorage.getItem('rubra_vid');
if (!sessionId) {
  sessionId = (crypto.randomUUID?.() ?? String(Date.now())) + '-' + Math.random().toString(36).slice(2, 8);
}
const persistVid = () => {
  if (isRubraHost) {
    document.cookie = `${cookieName}=${sessionId}; domain=.rubrastudios.site; path=/; max-age=31536000; samesite=lax`;
  } else {
    try { localStorage.setItem('rubra_vid', sessionId); } catch {}
  }
};
persistVid();

export const getSessionId = () => sessionId;

const device = () => ({
  ua: navigator.userAgent,
  lang: navigator.language,
  screen: `${screen.width}x${screen.height}`,
  tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
  mobile: /Mobi|Android|iPhone/i.test(navigator.userAgent),
  host: location.hostname,
});

/* bots, crawlers, link-preview fetchers and headless browsers don't count as visitors */
const BOT_UA = /bot|crawler|spider|slurp|facebookexternal|whatsapp|telegram|discord|skype|preview|headless|lighthouse|pagespeed|pingdom|uptime|scrapy|curl|wget|python-requests/i;
const isBot = () => BOT_UA.test(navigator.userAgent) || !!navigator.webdriver;
export const isBotUA = ua => BOT_UA.test(ua || '') || /headless/i.test(ua || '');

export const track = {
  page(path) {
    if (isBot()) return;
    db.insertEvent({
      type: 'page_view', path, sid: sessionId,
      referrer: document.referrer || null,
      ...device(),
    });
  },
  event(name, meta = {}) {
    if (isBot()) return;
    db.insertEvent({ type: 'custom', name, meta, sid: sessionId, ...device() });
  },
  leadOpen() { track.event('lead_modal_open'); },
  leadSubmit(payload) { track.event('lead_submit', payload); },
};

/* presence heartbeat — lets the admin tell who is actually on the site right now */
if (!isBot() && typeof document !== 'undefined' && !location.pathname.startsWith('/admin')) {
  const beat = () => db.insertEvent({ type: 'heartbeat', sid: sessionId, ...device() });
  beat();
  setInterval(() => { if (document.visibilityState === 'visible') beat(); }, 15000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') beat(); });

  /* realtime presence — admin sees exactly who is connected right now */
  if (supabase) {
    const ch = supabase.channel('rubra-online', { config: { presence: { key: sessionId } } });
    ch.subscribe(async status => {
      if (status === 'SUBSCRIBED') await ch.track({ vid: sessionId, host: location.hostname });
    });
  }
}
