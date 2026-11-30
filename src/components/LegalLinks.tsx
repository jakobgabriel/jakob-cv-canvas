import { config } from "@/data/config";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

/**
 * Impressum and privacy policy links, rendered only for the URLs set in
 * config.legal. The banner, the cookie settings and the footer all use this
 * so the three never drift apart.
 */
export const LegalLinks = ({ className }: { className?: string }) => {
  const { t } = useLanguage();
  // Optional chaining: tests and partial configs may omit `legal`.
  const { imprintUrl = "", privacyUrl = "" } = config?.legal ?? {};
  const links = [
    privacyUrl && { href: privacyUrl, label: t("cookies.privacy") },
    imprintUrl && { href: imprintUrl, label: t("cookies.imprint") },
  ].filter(Boolean) as { href: string; label: string }[];

  if (links.length === 0) return null;

  return (
    <span className={cn("inline-flex flex-wrap gap-x-3", className)}>
      {links.map((link) => (
        <a key={link.href} href={link.href} className="underline underline-offset-2 hover:text-primary">
          {link.label}
        </a>
      ))}
    </span>
  );
};
