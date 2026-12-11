export interface BrowserLeadContext {
  sourcePage: string;
  utmSummary: string;
}

const TRACKED_UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign'] as const;

export function readBrowserLeadContext(): BrowserLeadContext {
  if (typeof window === 'undefined') {
    return { sourcePage: '', utmSummary: '' };
  }
  const params = new URLSearchParams(window.location.search);
  const utmParts = TRACKED_UTM_KEYS.map((key) => {
    const val = params.get(key)?.trim();
    return val ? `${key}=${val}` : '';
  }).filter(Boolean);

  return {
    sourcePage: window.location.pathname.slice(0, 120),
    utmSummary: utmParts.join('&').slice(0, 240),
  };
}
