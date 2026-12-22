import { db } from './supabase.js';

/* one id per browser (localStorage) so multiple tabs count as one visitor */
let sessionId = localStorage.getItem('rubra_sid');
if (!sessionId) {
  sessionId = (crypto.randomUUID?.() ?? String(Date.now())) + '-' + Math.random().toString(36).slice(2, 8);
  localStorage.setItem('rubra_sid', sessionId);
}

export const getSessionId = () => sessionId;

const device = () => ({
  ua: navigator.userAgent,
  lang: navigator.language,
  screen: `${screen.width}x${screen.height}`,
  tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
  mobile: /Mobi|Android|iPhone/i.test(navigator.userAgent),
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
}
