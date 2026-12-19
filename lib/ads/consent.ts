export type ConsentValue = "accepted" | "declined";

const STORAGE_KEY = "cookie-consent";
export const CONSENT_CHANGE_EVENT = "cookie-consent-changed";

const GRANTED = { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted" } as const;
const DENIED = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" } as const;

/**
 * Google Consent Mode v2 defaults, inlined in <head> by the root layout so they run before any
 * Google tag. Everything starts denied; a visitor who accepted on an earlier visit is granted
 * straight away. Google requires Consent Mode v2 signals for EEA/UK traffic.
 */
export const CONSENT_MODE_DEFAULTS_SCRIPT =
    "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}" +
    `gtag('consent','default',${JSON.stringify({ ...DENIED, wait_for_update: 500 })});` +
    `try{if(localStorage.getItem('${STORAGE_KEY}')==='accepted')gtag('consent','update',${JSON.stringify(GRANTED)});}catch(e){}`;

declare global {
    interface Window {
        dataLayer?: unknown[];
    }
}

/** Sends a Consent Mode v2 update for the visitor's choice (Google tags read it from the dataLayer). */
function updateConsentMode(value: ConsentValue) {
    window.dataLayer = window.dataLayer || [];
    // gtag() pushes its `arguments` object, which is what Google tags expect in the dataLayer.
    // The rest parameter only types the call; gtag() must push `arguments` itself.
    // eslint-disable-next-line prefer-rest-params, @typescript-eslint/no-unused-vars
    const gtag = function (..._args: unknown[]) { window.dataLayer!.push(arguments); };
    gtag("consent", "update", value === "accepted" ? GRANTED : DENIED);
}

export function getStoredConsent(): ConsentValue | null {
    if (typeof window === "undefined") return null;
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "accepted" || value === "declined" ? value : null;
}

export function setStoredConsent(value: ConsentValue) {
    window.localStorage.setItem(STORAGE_KEY, value);
    updateConsentMode(value);
    window.dispatchEvent(new CustomEvent<ConsentValue>(CONSENT_CHANGE_EVENT, { detail: value }));
}

// Reopens the banner so the visitor can change an earlier decision.
export function clearStoredConsent() {
    window.localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent<null>(CONSENT_CHANGE_EVENT, { detail: null }));
}
