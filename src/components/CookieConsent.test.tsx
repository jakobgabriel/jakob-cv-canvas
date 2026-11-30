import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

vi.mock("@/contexts/LanguageContext", () => ({
  useLanguage: () => ({ t: (key: string) => key, language: "en" }),
}));
vi.mock("@/lib/googleAnalytics", () => ({
  GoogleAnalytics: { enable: vi.fn(), disable: vi.fn() },
}));

import { CookieConsent } from "./CookieConsent";
import { CookieManager } from "@/lib/cookieManager";

const clearCookies = () =>
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (name) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  });

describe("CookieConsent", () => {
  beforeEach(clearCookies);

  it("is a modal dialog that hides the page from assistive tech", () => {
    render(
      <>
        <button>page content</button>
        <CookieConsent />
      </>,
    );
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    // Radix marks everything outside the modal as hidden.
    expect(screen.queryByRole("button", { name: "page content" })).toBeNull();
  });

  it("treats Escape as Reject", () => {
    render(<CookieConsent />);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(CookieManager.hasConsentDecision()).toBe(true);
    expect(CookieManager.hasAnalyticsConsent()).toBe(false);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("does not render once a decision exists", () => {
    CookieManager.saveConsent({ analytics: false });
    render(<CookieConsent />);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
