import { describe, it, expect, beforeEach } from "vitest";
import Cookies from "js-cookie";
import { CookieManager, CONSENT_VERSION } from "./cookieManager";
import { GoogleAnalytics } from "./googleAnalytics";
import { applyConsent } from "./consent";

const clearAll = () =>
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (name) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  });

describe("CookieManager consent record", () => {
  beforeEach(clearAll);

  it("asks when nothing is stored, and analytics defaults to off", () => {
    expect(CookieManager.hasConsentDecision()).toBe(false);
    expect(CookieManager.hasAnalyticsConsent()).toBe(false);
  });

  it("stores version, timestamp and the choice", () => {
    CookieManager.saveConsent({ analytics: true });
    const record = CookieManager.getConsent();
    expect(record?.v).toBe(CONSENT_VERSION);
    expect(Number.isNaN(Date.parse(record!.ts))).toBe(false);
    expect(CookieManager.hasAnalyticsConsent()).toBe(true);
  });

  it("re-asks for legacy and outdated records", () => {
    Cookies.set("user-consent", "true");
    expect(CookieManager.hasConsentDecision()).toBe(false);
    Cookies.set("user-consent", JSON.stringify({ v: CONSENT_VERSION - 1, ts: "", analytics: true }));
    expect(CookieManager.hasAnalyticsConsent()).toBe(false);
  });

  it("removes the cookies earlier versions set", () => {
    Cookies.set("user-preferences", "{}");
    Cookies.set("user-tracking", "session_x");
    CookieManager.saveConsent({ analytics: false });
    expect(Cookies.get("user-preferences")).toBeUndefined();
    expect(Cookies.get("user-tracking")).toBeUndefined();
  });

  it("notifies subscribers", () => {
    let calls = 0;
    const off = CookieManager.subscribe(() => calls++);
    CookieManager.saveConsent({ analytics: false });
    off();
    CookieManager.saveConsent({ analytics: false });
    expect(calls).toBe(1);
  });
});

describe("withdrawing consent", () => {
  beforeEach(clearAll);

  it("deletes GA cookies and sets the kill switch", () => {
    GoogleAnalytics.setTrackingId("G-TEST");
    document.cookie = "_ga=GA1.1.1; path=/";
    document.cookie = "_ga_TEST=GS1.1; path=/";
    document.cookie = "keep=1; path=/";

    applyConsent(false);

    expect(document.cookie).not.toMatch(/_ga/);
    expect(document.cookie).toMatch(/keep=1/);
    expect((window as unknown as Record<string, unknown>)["ga-disable-G-TEST"]).toBe(true);
    expect(CookieManager.hasConsentDecision()).toBe(true);
    expect(CookieManager.hasAnalyticsConsent()).toBe(false);
  });
});
