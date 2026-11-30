import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Cookie, Shield, BarChart3 } from 'lucide-react';
import { CookieManager } from '@/lib/cookieManager';
import { applyConsent, onOpenCookieSettings } from '@/lib/consent';
import { useLanguage } from '@/contexts/LanguageContext';
import { LegalLinks } from '@/components/LegalLinks';

/**
 * Change or withdraw consent. Reachable two ways: the floating cookie button
 * (once a choice exists) and the "Cookie settings" link in the footer, which
 * works at any time. Withdrawing goes through applyConsent(false), which
 * switches GA off and deletes its cookies — not just a consent-mode update.
 */
export const CookieSettings = () => {
  const { t } = useLanguage();
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hasDecision, setHasDecision] = useState(false);

  useEffect(() => {
    const sync = () => setHasDecision(CookieManager.hasConsentDecision());
    sync();
    return CookieManager.subscribe(sync);
  }, []);

  useEffect(() => onOpenCookieSettings(() => setIsOpen(true)), []);

  // Always open on the stored choice, not on whatever was toggled last time.
  useEffect(() => {
    if (isOpen) setAnalyticsEnabled(CookieManager.hasAnalyticsConsent());
  }, [isOpen]);

  const handleSave = () => {
    applyConsent(analyticsEnabled);
    setIsOpen(false);
  };

  return (
    <>
      {hasDecision && (
        <Button
          variant="outline"
          size="icon"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 left-6 z-50 w-12 h-12 rounded-full shadow-elegant opacity-50 hover:opacity-100 transition-all duration-300 hover:scale-110 border-border/50 hover:border-primary bg-background/80 backdrop-blur-sm"
          aria-label={t('cookies.settings')}
          title={t('cookies.settings')}
        >
          <Cookie className="w-5 h-5" aria-hidden="true" />
        </Button>
      )}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Cookie className="w-5 h-5 text-primary" aria-hidden="true" />
              {t('cookies.title')}
            </DialogTitle>
            <DialogDescription>{t('cookies.description')}</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              <Shield className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
              <div className="flex-1">
                <div className="font-medium text-sm">{t('cookies.essential.title')}</div>
                <div className="text-muted-foreground text-xs mt-1">
                  {t('cookies.essential.description')}
                </div>
              </div>
              <Badge variant="secondary" className="text-xs">{t('cookies.required')}</Badge>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              <BarChart3 className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
              <div className="flex-1">
                <label htmlFor="cookie-settings-analytics" className="font-medium text-sm">
                  {t('cookies.analytics.title')}
                </label>
                <div className="text-muted-foreground text-xs mt-1">
                  {t('cookies.analytics.description')}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  id="cookie-settings-analytics"
                  checked={analyticsEnabled}
                  onCheckedChange={setAnalyticsEnabled}
                />
                <Badge variant="outline" className="text-xs">{t('cookies.optional')}</Badge>
              </div>
            </div>
          </div>

          <LegalLinks className="text-xs text-muted-foreground" />

          <div className="flex gap-2">
            <Button onClick={handleSave} className="flex-1">
              {t('cookies.savePreferences')}
            </Button>
            <Button variant="outline" onClick={() => setIsOpen(false)} className="flex-1">
              {t('common.cancel')}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
