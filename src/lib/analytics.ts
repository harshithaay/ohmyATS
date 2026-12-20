export const ANALYTICS_CONSENT_KEY = "ohmyats-analytics-consent-v1";
export const ANALYTICS_CONSENT_EVENT = "ohmyats-analytics-consent";
type Consent = "accepted" | "declined";
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};
let starting: Promise<void> | undefined;

export function getAnalyticsConsent(): Consent | null {
  try {
    const value = localStorage.getItem(ANALYTICS_CONSENT_KEY);
    return value === "accepted" || value === "declined" ? value : null;
  } catch { return null; }
}

export function setAnalyticsConsent(consent: Consent) {
  try { localStorage.setItem(ANALYTICS_CONSENT_KEY, consent); } catch { /* Storage can be blocked. */ }
  window.dispatchEvent(new CustomEvent(ANALYTICS_CONSENT_EVENT));
  if (consent === "accepted") void initialiseAnalytics();
  else if (document.getElementById("ohmyats-gtm")) window.location.reload();
}

export function initialiseAnalytics(): Promise<void> {
  if (getAnalyticsConsent() !== "accepted") return Promise.resolve();
  if (starting) return starting;
  starting = (async () => {
    const analyticsWindow = window as AnalyticsWindow;
    analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];
    analyticsWindow.gtag = function (..._args: unknown[]) {
      // gtag consumes an Arguments object, rather than a normal array.
      analyticsWindow.dataLayer?.push(arguments);
    };
    const gtag = analyticsWindow.gtag;
    gtag("consent", "default", {
      analytics_storage: "granted", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied",
    });
    gtag("set", "developer_id.dZjgwMW", true);
    gtag("js", new Date());
    analyticsWindow.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const script = document.createElement("script");
    script.id = "ohmyats-gtm";
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=GTM-KV4XJPSM";
    document.head.appendChild(script);

  })();
  return starting;
}
