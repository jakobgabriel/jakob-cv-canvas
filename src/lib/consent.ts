import { CookieManager } from "@/lib/cookieManager";
import { GoogleAnalytics } from "@/lib/googleAnalytics";

/**
 * Store a consent decision and apply it immediately. The single path used by
 * the banner and the settings dialog, so withdrawing is exactly as thorough
 * as consenting: GA is switched off, its kill switch set and its cookies
 * deleted.
 */
export const applyConsent = (analytics: boolean): void => {
  CookieManager.saveConsent({ analytics });
  if (analytics) {
    GoogleAnalytics.enable();
  } else {
    GoogleAnalytics.disable();
  }
};

const OPEN_SETTINGS_EVENT = "open-cookie-settings";

/** Open the cookie settings dialog from anywhere, e.g. the footer link. */
export const openCookieSettings = (): void => {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
};

export const onOpenCookieSettings = (fn: () => void): (() => void) => {
  window.addEventListener(OPEN_SETTINGS_EVENT, fn);
  return () => window.removeEventListener(OPEN_SETTINGS_EVENT, fn);
};
