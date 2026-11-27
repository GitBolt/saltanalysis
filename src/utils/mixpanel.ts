import mixpanel from 'mixpanel-browser';

type EventProperties = Record<string, string | number | boolean | null | undefined>;

const MIXPANEL_TOKEN = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN || 'ba825f5e38a7350fa16056217a546586';
let initialized = false;
let lastTrackedPath = '';

const cleanProperties = (properties: EventProperties = {}) =>
  Object.fromEntries(Object.entries(properties).filter(([, value]) => value !== undefined));

const getPageType = (path: string) => {
  if (path === '/') return 'home';
  if (path === '/lab') return 'lab';
  if (path === '/exam') return 'exam_mode';
  if (path === '/quiz') return 'quiz';
  if (path === '/viva') return 'viva';
  if (path === '/salt-analysis-chart') return 'chart';
  if (path === '/how-to-do-salt-analysis') return 'guide';
  if (path.startsWith('/ion')) return 'ion';
  if (path.startsWith('/test')) return 'named_test';
  if (path.startsWith('/group')) return 'group';
  if (path.startsWith('/identify')) return 'identify';
  if (path.includes('/analysis')) return 'salt_analysis';
  if (path.includes('/flow')) return 'flow_diagram';
  if (path.startsWith('/category/')) return 'category';
  return 'other';
};

export const initMixpanel = () => {
  if (typeof window === 'undefined' || initialized) return;

  mixpanel.init(MIXPANEL_TOKEN, {
    debug: process.env.NODE_ENV === 'development',
    track_pageview: false,
    persistence: 'localStorage',
    stop_utm_persistence: true,
  });
  mixpanel.register({
    app: 'Salt Analysis',
    environment: process.env.NODE_ENV,
  });
  initialized = true;
};

export const trackEvent = (name: string, properties: EventProperties = {}) => {
  if (typeof window === 'undefined') return;
  if (!initialized) initMixpanel();

  try {
    mixpanel.track(name, cleanProperties(properties));
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.warn(`Mixpanel event failed: ${name}`, error);
    }
  }
};

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const;

const AI_RULES: Array<[string, RegExp]> = [
  ['ChatGPT', /chatgpt|openai/i],
  ['Perplexity', /perplexity/i],
  ['Gemini', /gemini|bard\.google/i],
  ['Claude', /claude|anthropic/i],
  ['Copilot', /copilot/i],
  ['Grok', /grok|(^|\.)x\.ai$/i],
  ['Meta AI', /meta\.ai/i],
  ['Other AI', /duck\.ai|you\.com|phind|deepseek|mistral|poe\.com|kagi|notebooklm|notebook\.google|genspark|qwen|kimi/i],
];

/** Which AI assistant (if any) sent this visit. A real external referrer beats a UTM tag. */
export const classifyAI = (refHost: string, utmSource: string | null): string => {
  for (const [name, re] of AI_RULES) if (re.test(refHost)) return name;
  if (refHost !== 'direct' && !/saltanalysis\.com$/.test(refHost)) return 'Non-AI';
  for (const [name, re] of AI_RULES) if (utmSource && re.test(utmSource)) return name;
  return 'Non-AI';
};

const VISIT_KEY = 'sa:visit:v1';

/**
 * Source of the current visit (browser session). Registered as super properties, so every
 * event carries the visit's own source instead of a UTM remembered from weeks ago.
 * First-touch values are kept separately with register_once.
 */
const registerVisit = (parsed: URL): boolean => {
  try {
    if (window.sessionStorage.getItem(VISIT_KEY)) return false;
    const refHost = document.referrer ? new URL(document.referrer).hostname : 'direct';
    const utm: Record<string, string> = {};
    UTM_KEYS.forEach((key) => {
      const value = parsed.searchParams.get(key);
      if (value) utm[key] = value;
    });
    const visit = {
      visit_ai_source: classifyAI(refHost, utm.utm_source ?? null),
      visit_referrer_domain: refHost,
      visit_utm_source: utm.utm_source ?? 'none',
      visit_utm_medium: utm.utm_medium ?? 'none',
      visit_landing_path: parsed.pathname,
    };
    window.sessionStorage.setItem(VISIT_KEY, JSON.stringify(visit));
    mixpanel.register(visit);
    mixpanel.register_once({
      first_ai_source: visit.visit_ai_source,
      first_referrer_domain: refHost,
      first_landing_path: parsed.pathname,
      ...Object.fromEntries(Object.entries(utm).map(([k, v]) => [`first_${k}`, v])),
    });
    return true;
  } catch {
    return false;
  }
};

export { getPageType };

export const trackPageView = (url: string) => {
  if (typeof window === 'undefined') return;

  const parsed = new URL(url, window.location.origin);
  const path = parsed.pathname;
  if (path === lastTrackedPath) return;
  lastTrackedPath = path;

  if (!initialized) initMixpanel();
  const isLanding = registerVisit(parsed);

  const campaignProperties = UTM_KEYS.reduce<EventProperties>(
    (properties, key) => {
      const value = parsed.searchParams.get(key);
      if (value) properties[key] = value;
      return properties;
    },
    {}
  );

  trackEvent('Page Viewed', {
    page_path: path,
    page_type: getPageType(path),
    page_title: document.title,
    referrer: document.referrer || undefined,
    is_landing: isLanding,
    ...campaignProperties,
  });
};
