import Cookies from "js-cookie";

/**
 * The visitor's consent decision, stored in a single strictly-necessary
 * cookie. Version and timestamp are kept so the decision can be evidenced
 * (Art. 7(1) GDPR) and so a change to the banner — new tool, new purpose —
 * re-asks everyone by bumping CONSENT_VERSION.
 */
export interface ConsentRecord {
  v: number;
  ts: string;
  analytics: boolean;
}

/**
 * Bump whenever the banner text, the tools used or their purposes change.
 * v2: first version with an informed, default-off analytics choice; the
 * earlier `user-consent=true` cookies were given against a pre-ticked switch
 * and are deliberately not carried over.
 */
export const CONSENT_VERSION = 2;

/** Ask again after six months, in line with regulator guidance. */
const CONSENT_DAYS = 180;

const CONSENT_COOKIE = "user-consent";
/** Cookies from earlier versions, removed on sight. */
const LEGACY_COOKIES = ["user-preferences", "user-tracking"];

const listeners = new Set<() => void>();

export class CookieManager {
  /**
   * `secure` is conditional: a secure cookie is silently dropped over plain
   * http, so hard-coding it meant consent never persisted on localhost.
   */
  private static attributes(days: number): Cookies.CookieAttributes {
    return {
      expires: days,
      sameSite: "Strict",
      secure: typeof window !== "undefined" && window.location.protocol === "https:",
    };
  }

  /** The current, valid consent record, or null if the visitor must be asked. */
  static getConsent(): ConsentRecord | null {
    const raw = Cookies.get(CONSENT_COOKIE);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      if (
        parsed &&
        typeof parsed === "object" &&
        parsed.v === CONSENT_VERSION &&
        typeof parsed.analytics === "boolean"
      ) {
        return parsed as ConsentRecord;
      }
    } catch {
      // Legacy "true"/"false" values and hand-edited cookies land here.
    }
    return null;
  }

  /** Whether the visitor has answered the current version of the banner. */
  static hasConsentDecision(): boolean {
    return this.getConsent() !== null;
  }

  /** Whether the visitor has opted in to analytics. Defaults to false. */
  static hasAnalyticsConsent(): boolean {
    return this.getConsent()?.analytics === true;
  }

  /** Record a decision. Also clears cookies left by earlier versions. */
  static saveConsent(choice: { analytics: boolean }): ConsentRecord {
    const record: ConsentRecord = {
      v: CONSENT_VERSION,
      ts: new Date().toISOString(),
      analytics: choice.analytics,
    };
    Cookies.set(CONSENT_COOKIE, JSON.stringify(record), this.attributes(CONSENT_DAYS));
    LEGACY_COOKIES.forEach((name) => Cookies.remove(name));
    listeners.forEach((fn) => fn());
    return record;
  }

  /** Subscribe to consent changes; returns an unsubscribe function. */
  static subscribe(fn: () => void): () => void {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }
}
