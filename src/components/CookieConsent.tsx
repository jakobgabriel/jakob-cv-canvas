import { useState, useEffect } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { X, Cookie, Shield, BarChart3 } from "lucide-react";
import { CookieManager } from "@/lib/cookieManager";
import { applyConsent } from "@/lib/consent";
import { useLanguage } from "@/contexts/LanguageContext";
import { LegalLinks } from "@/components/LegalLinks";

/**
 * First-visit consent banner.
 *
 * - Nothing optional loads before a choice: GA is only injected by
 *   applyConsent(true).
 * - Accept and Reject are the same size and style, so rejecting is exactly as
 *   easy as accepting.
 * - The analytics switch starts off. A pre-ticked box is not valid consent
 *   (CJEU Planet49, BGH Cookie-Einwilligung II), and "Save choices" used to
 *   opt people in who never touched it.
 * - It is modal: the page behind is dimmed and inert (no clicks, scrolling
 *   or keyboard focus) until the visitor decides. Radix supplies the focus
 *   trap, scroll lock and aria-hidden on the rest of the page. The privacy
 *   policy and Impressum stay reachable through the links inside the dialog.
 * - Clicking the backdrop does nothing; Escape and the X both count as Reject,
 *   so the quickest way out never means consent.
 */
export const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const sync = () => setIsVisible(!CookieManager.hasConsentDecision());
    sync();
    // A choice made through the footer's settings link also closes the banner.
    return CookieManager.subscribe(sync);
  }, []);

  const decide = (analytics: boolean) => {
    applyConsent(analytics);
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <DialogPrimitive.Root open modal>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm" />
        <DialogPrimitive.Content
          aria-describedby="cookie-banner-description"
          onEscapeKeyDown={() => decide(false)}
          onPointerDownOutside={(e) => e.preventDefault()}
          onInteractOutside={(e) => e.preventDefault()}
          className="fixed z-[61] inset-x-4 bottom-4 max-h-[calc(100dvh-2rem)] overflow-y-auto sm:inset-x-auto sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:w-[28rem] sm:-translate-x-1/2 sm:-translate-y-1/2 focus:outline-none"
        >
          <Card className="p-4 border shadow-professional bg-card">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <Cookie className="w-5 h-5 text-primary" aria-hidden="true" />
                <DialogPrimitive.Title className="font-medium text-sm">
                  {t("cookies.title")}
                </DialogPrimitive.Title>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => decide(false)}
                className="h-6 w-6 p-0"
                aria-label={t("cookies.close")}
                title={t("cookies.close")}
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>

            <p id="cookie-banner-description" className="text-sm text-muted-foreground mb-2">
              {t("cookies.description")}
            </p>
            <p className="text-xs text-muted-foreground mb-4">
              {!showDetails && (
                <button
                  onClick={() => setShowDetails(true)}
                  className="text-primary hover:underline mr-3"
                  aria-expanded={false}
                >
                  {t("cookies.learnMore")}
                </button>
              )}
              <LegalLinks />
            </p>

            {showDetails && (
              <div className="mb-4 space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <Shield
                    className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <div className="font-medium">{t("cookies.essential.title")}</div>
                    <div className="text-muted-foreground text-xs">
                      {t("cookies.essential.description")}
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {t("cookies.required")}
                  </Badge>
                </div>

                <div className="flex items-start gap-2">
                  <BarChart3
                    className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <label htmlFor="cookie-banner-analytics" className="font-medium">
                      {t("cookies.analytics.title")}
                    </label>
                    <div className="text-muted-foreground text-xs">
                      {t("cookies.analytics.description")}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      id="cookie-banner-analytics"
                      checked={analyticsEnabled}
                      onCheckedChange={setAnalyticsEnabled}
                      className="scale-75"
                    />
                    <Badge variant="outline" className="text-xs">
                      {t("cookies.optional")}
                    </Badge>
                  </div>
                </div>

                <button
                  onClick={() => setShowDetails(false)}
                  className="text-primary hover:underline text-xs"
                  aria-expanded={true}
                >
                  {t("cookies.showLess")}
                </button>
              </div>
            )}

            <div className="flex gap-2">
              <Button onClick={() => decide(false)} size="sm" className="flex-1 h-8">
                {t("cookies.decline")}
              </Button>
              <Button onClick={() => decide(true)} size="sm" className="flex-1 h-8">
                {t("cookies.acceptAll")}
              </Button>
            </div>
            {showDetails && (
              <Button
                onClick={() => decide(analyticsEnabled)}
                variant="outline"
                size="sm"
                className="w-full h-8 mt-2"
              >
                {t("cookies.savePreferences")}
              </Button>
            )}
          </Card>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};
