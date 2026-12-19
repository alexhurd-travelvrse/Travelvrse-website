export const DEFAULT_CLARITY_PROJECT_ID = 'zvg08q0nz5';
export const CONSENT_STORAGE_KEY = 'travelvrse_cookie_consent';
export const CLARITY_SCRIPT_ID = 'travelvrse-clarity-script';
export const CLARITY_COOKIE_NAMES = ['_clck', '_clsk', 'CLID', 'ANONCHK', 'MR', 'MUID', 'SM'];

const BOT_UA_RE = /HeadlessChrome|PhantomJS|Playwright|Puppeteer|Slurp|bingbot|AhrefsBot|SemrushBot|Bytespider|GPTBot|ClaudeBot|PerplexityBot|OAI-SearchBot|YandexBot|Baiduspider|DotBot|MJ12bot|Prerender|vercel-screenshot|Lighthouse|PageSpeed/i;

export function getClarityProjectId() {
  const raw =
    typeof import.meta !== 'undefined' && import.meta && import.meta.env
      ? import.meta.env.VITE_CLARITY_PROJECT_ID
      : undefined;
  if (raw === undefined) {
    return DEFAULT_CLARITY_PROJECT_ID;
  }
  return String(raw).trim();
}

function isDevOrTunnelHostname(hostname) {
  const host = String(hostname || '').toLowerCase();
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '0.0.0.0' ||
    host.includes('trycloudflare.com') ||
    host.includes('ngrok') ||
    host.includes('loca.lt') ||
    host.endsWith('.local')
  );
}

export function isClarityEnvironmentBlocked(win = typeof window !== 'undefined' ? window : null) {
  if (!win || !win.location) return true;
  if (isDevOrTunnelHostname(win.location.hostname)) return true;

  if (typeof win.__isOwnerOrBotBlocked === 'function') {
    return Boolean(win.__isOwnerOrBotBlocked());
  }

  try {
    if (win.navigator && win.navigator.webdriver === true) return true;
    const ua = String((win.navigator && win.navigator.userAgent) || '');
    if (BOT_UA_RE.test(ua)) return true;

    const path = String(win.location.pathname || '');
    if (path === '/ignore-me' || path === '/notrack' || path.startsWith('/presenter')) {
      return true;
    }

    const ls = win.localStorage;
    if (ls && (ls.getItem('ignore_analytics') === 'true' || ls.getItem('is_owner') === 'true')) {
      return true;
    }

    const ss = win.sessionStorage;
    if (ss && (ss.getItem('ignore_analytics') === 'true' || ss.getItem('is_owner') === 'true')) {
      return true;
    }

    const cookieStr = String((win.document && win.document.cookie) || '');
    if (cookieStr) {
      const hasOwnerCookie = cookieStr.split(';').some((part) => {
        const trimmed = part.trim();
        return trimmed.startsWith('ignore_analytics=true') || trimmed.startsWith('is_owner=true');
      });
      if (hasOwnerCookie) return true;
    }
  } catch {
    // Ignore storage access errors
  }

  return false;
}

export function getCookieConsentState(win = typeof window !== 'undefined' ? window : null) {
  if (!win) return 'unset';
  try {
    const val = win.localStorage ? win.localStorage.getItem(CONSENT_STORAGE_KEY) : null;
    if (val === 'accepted' || val === 'rejected') return val;
  } catch {
    // Ignore storage access errors
  }
  return 'unset';
}

export function clearClarityCookies(
  doc = typeof document !== 'undefined' ? document : null,
  win = typeof window !== 'undefined' ? window : null
) {
  if (!doc) return;
  try {
    const hostname = String((win && win.location && win.location.hostname) || '').toLowerCase();
    const rootDomain = hostname.replace(/^www\./, '');
    const hasDot = rootDomain.includes('.');

    for (const name of CLARITY_COOKIE_NAMES) {
      doc.cookie = `${name}=; path=/; max-age=0; SameSite=Lax`;
      if (hasDot) {
        doc.cookie = `${name}=; domain=.${rootDomain}; path=/; max-age=0; SameSite=Lax`;
      }
    }
  } catch {
    // Ignore cookie errors
  }
}

function ensureClarityStub(win) {
  if (typeof win.clarity !== 'function') {
    win.clarity = function () {
      (win.clarity.q = win.clarity.q || []).push(arguments);
    };
  }
}

function injectClarityScript(projectId, doc) {
  if (!doc || typeof doc.createElement !== 'function') return false;
  if (
    (typeof doc.getElementById === 'function' && doc.getElementById(CLARITY_SCRIPT_ID)) ||
    (typeof doc.querySelector === 'function' && doc.querySelector('script[src*="clarity.ms/tag/"]'))
  ) {
    return false;
  }

  const script = doc.createElement('script');
  script.id = CLARITY_SCRIPT_ID;
  script.type = 'text/javascript';
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${encodeURIComponent(projectId)}`;

  const firstScript = typeof doc.getElementsByTagName === 'function' ? doc.getElementsByTagName('script')[0] : null;
  if (firstScript && firstScript.parentNode && typeof firstScript.parentNode.insertBefore === 'function') {
    firstScript.parentNode.insertBefore(script, firstScript);
  } else {
    const target = doc.head || doc.documentElement;
    if (target && typeof target.appendChild === 'function') {
      target.appendChild(script);
    } else {
      return false;
    }
  }
  return true;
}

export function syncClarityConsent(options = {}) {
  const win = options.win !== undefined ? options.win : (typeof window !== 'undefined' ? window : null);
  const doc = options.doc !== undefined ? options.doc : (typeof document !== 'undefined' ? document : null);
  const projectId = options.projectId !== undefined ? String(options.projectId).trim() : getClarityProjectId();

  if (!projectId) {
    return { active: false, mode: 'disabled' };
  }

  if (isClarityEnvironmentBlocked(win)) {
    if (win && typeof win.clarity === 'function') {
      win.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
      win.clarity('consent', false);
    }
    clearClarityCookies(doc, win);
    return { active: false, mode: 'blocked' };
  }

  const consent = getCookieConsentState(win);

  if (consent === 'rejected') {
    if (typeof win.clarity === 'function') {
      win.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
      win.clarity('consent', false);
    }
    clearClarityCookies(doc, win);
    return { active: false, mode: 'rejected' };
  }

  if (consent === 'accepted') {
    ensureClarityStub(win);
    win.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
    injectClarityScript(projectId, doc);
    return { active: true, mode: 'full' };
  }

  // consent === 'unset': strictly cookieless Consent V2 mode prior to explicit choice
  ensureClarityStub(win);
  win.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
  injectClarityScript(projectId, doc);
  return { active: true, mode: 'cookieless' };
}

function canSendClaritySignal(win) {
  return Boolean(
    win &&
      typeof win.clarity === 'function' &&
      !isClarityEnvironmentBlocked(win) &&
      getCookieConsentState(win) !== 'rejected'
  );
}

export function tagClarity(key, value, win = typeof window !== 'undefined' ? window : null) {
  if (!canSendClaritySignal(win)) return false;
  const cleanKey = String(key ?? '').trim();
  const cleanVal = String(value ?? '').trim();
  if (!cleanKey || !cleanVal) return false;
  try {
    win.clarity('set', cleanKey, cleanVal);
    return true;
  } catch {
    return false;
  }
}

export function trackClarityEvent(eventName, win = typeof window !== 'undefined' ? window : null) {
  if (!canSendClaritySignal(win)) return false;
  const cleanEvent = String(eventName ?? '').trim();
  if (!cleanEvent) return false;
  try {
    win.clarity('event', cleanEvent);
    return true;
  } catch {
    return false;
  }
}

function classifyPageType(pathname) {
  const path = String(pathname || '/').toLowerCase();
  if (path === '/' || path === '') return 'home';
  if (/^\/destinations\/london\/[^/]+\/non-touristy-zones\/?$/.test(path)) return 'non_touristy_zones';
  if (/^\/destinations\/london\/[^/]+\/stays\//.test(path)) return 'stay';
  if (/^\/destinations\/london\/[^/]+\/places\//.test(path)) return 'place';
  if (/^\/destinations\/london\/[^/]+\/?$/.test(path)) return 'neighbourhood';
  if (path.startsWith('/compare/')) return 'compare';
  if (path.startsWith('/vibe-match') || path.startsWith('/pull')) return 'vibe_match';
  if (path.startsWith('/partner')) return 'partner';
  if (path.startsWith('/creator')) return 'creator';
  if (path.startsWith('/about')) return 'about';
  if (path.startsWith('/scouts/')) return 'scout';
  if (path.startsWith('/cookies') || path.startsWith('/cookie-policy') || path.startsWith('/credits')) return 'legal';
  return 'other';
}

export function tagClarityRoute(pathname = '/', win = typeof window !== 'undefined' ? window : null) {
  const cleanPath = String(pathname || '/').trim() || '/';
  const pageType = classifyPageType(cleanPath);
  const pathOk = tagClarity('page_path', cleanPath, win);
  const typeOk = tagClarity('page_type', pageType, win);

  const hoodMatch = cleanPath.match(/^\/destinations\/london\/([^/]+)/i);
  if (hoodMatch && hoodMatch[1]) {
    tagClarity('neighbourhood', hoodMatch[1].toLowerCase(), win);
  }
  return pathOk || typeOk;
}
