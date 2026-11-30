import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface LanguageContextType {
  language: string;
  setLanguage: (language: string) => void;
  availableLanguages: string[];
  t: (key: string) => string;
}

const translations: Record<string, Record<string, string>> = {
  en: {
    "nav.experience": "Experience",
    "nav.education": "Education",
    "nav.skills": "Skills",
    "nav.contact": "Contact",
    "hero.downloadResume": "Download Resume",
    "hero.bookCall": "Book a Call",
    "skills.level": "Level",
    "cta.heading": "Open to Digital Manufacturing & IIoT roles",
    "cta.description":
      "Happy to talk through smart-factory, analytics, or transformation work — a call is the fastest way to start.",
    "timeline.professionalJourney": "Professional Journey",
    "timeline.journeyDescription":
      "Experience and education that shaped my career in digital transformation.",
    "timeline.experience": "Experience",
    "timeline.education": "Education",
    "timeline.keyAchievements": "Key Achievements",
    "timeline.projects": "Projects",
    "timeline.companyHistory": "Company history",
    "timeline.responsibilities": "Tasks & Responsibilities",
    "timeline.technologies": "Technologies",
    "timeline.subjects": "Key Subjects",
    "timeline.coursework": "Coursework",
    "timeline.score": "Score",
    "skills.skillsAndExpertise": "Skills & Expertise",
    "skills.skillsDescription":
      "Core competencies and technical skills across business and technology domains.",
    "skills.coreCompetencies": "Core Competencies",
    "skills.competenciesDescription":
      "Expertise spanning technology, business, and leadership domains",
    "skills.technicalExcellence": "Technical Excellence",
    "skills.leadershipSoft": "Leadership & Soft Skills",
    "skills.certifications": "Certifications",
    "skills.languages": "Languages",
    "skills.technicalSkills": "Technical Skills",
    "contact.getInTouch": "Get In Touch",
    "contact.contactDescription": "Interested in discussing digital transformation opportunities?",
    "contact.letsTalk": "Let's Talk",
    "contact.otherWays": "Other ways to connect",
    "contact.responseTime": "Usually responds within 24 hours",
    "contact.form.name": "Name",
    "contact.form.email": "Email",
    "contact.form.subject": "Subject",
    "contact.form.message": "Message",
    "contact.form.namePlaceholder": "Your name",
    "contact.form.emailPlaceholder": "your.email@company.com",
    "contact.form.subjectPlaceholder": "Partnership opportunity",
    "contact.form.messagePlaceholder": "Tell me about your digital transformation needs...",
    "contact.form.sendMessage": "Send Message",
    "contact.form.sending": "Sending...",
    "contact.form.successTitle": "Message sent successfully!",
    "contact.form.successDescription": "Thank you for your message. I'll get back to you soon.",
    "contact.form.errorTitle": "Failed to send message",
    "contact.form.errorDescription":
      "There was an error sending your message. Please try again or contact me directly via email.",
    "contact.form.disabledTitle": "Contact form disabled",
    "contact.form.disabledDescription":
      "The contact form is currently disabled. Please use the email link instead.",
    "contact.form.disabledNotice":
      "Contact form is currently disabled. Please use the email link above.",
    "contact.form.privacyNotice":
      "Your details are sent via the service FormSubmit (formsubmit.co) to my inbox and used only to answer your enquiry. Company and phone are optional.",
    "cookies.title": "Cookie Preferences",
    "cookies.description":
      "With your consent I use Google Analytics (Google Ireland Ltd.) to see which parts of this site are read. This sets cookies and may transfer data to Google in the USA. Nothing is loaded unless you accept, and you can change your mind any time via “Cookie settings” at the bottom of the page.",
    "cookies.learnMore": "Details",
    "cookies.showLess": "Hide details",
    "cookies.acceptAll": "Accept",
    "cookies.decline": "Reject",
    "cookies.close": "Close and reject",
    "cookies.essential.title": "Necessary",
    "cookies.essential.description":
      "Stores your cookie choice (cookie “user-consent”, 6 months) and, if you change them, your language and theme (browser storage). No consent needed.",
    "cookies.analytics.title": "Analytics (Google Analytics 4)",
    "cookies.analytics.description":
      "Provider: Google Ireland Ltd. Measures page views, sections read and clicks, without ad features. Cookies “_ga” and “_ga_*”, 6 months. Data may be transferred to the USA (EU–US Data Privacy Framework).",
    "cookies.required": "Always on",
    "cookies.optional": "Optional",
    "cookies.savePreferences": "Save choices",
    "cookies.settings": "Cookie settings",
    "cookies.privacy": "Privacy policy",
    "cookies.imprint": "Imprint",
    "common.cancel": "Cancel",
    loading: "Loading...",
    close: "Close",
  },
  de: {
    "nav.experience": "Erfahrung",
    "nav.education": "Bildung",
    "nav.skills": "Fähigkeiten",
    "nav.contact": "Kontakt",
    "hero.downloadResume": "Lebenslauf Herunterladen",
    "hero.bookCall": "Gespräch buchen",
    "skills.level": "Niveau",
    "cta.heading": "Offen für Rollen in Digital Manufacturing & IIoT",
    "cta.description":
      "Gerne sprechen wir über Smart-Factory-, Analytics- oder Transformationsprojekte — ein Gespräch ist der schnellste Einstieg.",
    "timeline.professionalJourney": "Beruflicher Werdegang",
    "timeline.journeyDescription":
      "Erfahrungen und Bildung, die meine Karriere in der digitalen Transformation geprägt haben.",
    "timeline.experience": "Berufserfahrung",
    "timeline.education": "Bildungsweg",
    "timeline.keyAchievements": "Wichtigste Erfolge",
    "timeline.projects": "Projekte",
    "timeline.companyHistory": "Firmenhistorie",
    "timeline.responsibilities": "Aufgaben & Verantwortlichkeiten",
    "timeline.technologies": "Technologien",
    "timeline.subjects": "Kernfächer",
    "timeline.coursework": "Studieninhalte",
    "timeline.score": "Bewertung",
    "skills.skillsAndExpertise": "Fähigkeiten & Expertise",
    "skills.skillsDescription":
      "Kernkompetenzen und technische Fähigkeiten in Geschäfts- und Technologiebereichen.",
    "skills.coreCompetencies": "Kernkompetenzen",
    "skills.competenciesDescription": "Expertise in Technologie-, Geschäfts- und Führungsbereichen",
    "skills.technicalExcellence": "Technische Exzellenz",
    "skills.leadershipSoft": "Führung & Soft Skills",
    "skills.certifications": "Zertifizierungen",
    "skills.languages": "Sprachen",
    "skills.technicalSkills": "Technische Fähigkeiten",
    "contact.getInTouch": "Kontakt Aufnehmen",
    "contact.contactDescription":
      "Interessiert an der Diskussion von Möglichkeiten der digitalen Transformation?",
    "contact.letsTalk": "Lassen Sie uns sprechen",
    "contact.otherWays": "Weitere Kontaktmöglichkeiten",
    "contact.responseTime": "Antwortzeit in der Regel innerhalb von 24 Stunden",
    "contact.form.name": "Name",
    "contact.form.email": "E-Mail",
    "contact.form.subject": "Betreff",
    "contact.form.message": "Nachricht",
    "contact.form.namePlaceholder": "Ihr Name",
    "contact.form.emailPlaceholder": "ihre.email@unternehmen.com",
    "contact.form.subjectPlaceholder": "Partnerschaftsmöglichkeit",
    "contact.form.messagePlaceholder":
      "Erzählen Sie mir von Ihren Anforderungen zur digitalen Transformation...",
    "contact.form.sendMessage": "Nachricht Senden",
    "contact.form.sending": "Wird gesendet...",
    "contact.form.successTitle": "Nachricht erfolgreich gesendet!",
    "contact.form.successDescription":
      "Vielen Dank für Ihre Nachricht. Ich melde mich bald bei Ihnen.",
    "contact.form.errorTitle": "Nachricht konnte nicht gesendet werden",
    "contact.form.errorDescription":
      "Beim Senden Ihrer Nachricht ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut oder kontaktieren Sie mich direkt per E-Mail.",
    "contact.form.disabledTitle": "Kontaktformular deaktiviert",
    "contact.form.disabledDescription":
      "Das Kontaktformular ist derzeit deaktiviert. Bitte verwenden Sie stattdessen den E-Mail-Link.",
    "contact.form.disabledNotice":
      "Das Kontaktformular ist derzeit deaktiviert. Bitte verwenden Sie den obigen E-Mail-Link.",
    "contact.form.privacyNotice":
      "Ihre Angaben werden über den Dienst FormSubmit (formsubmit.co) an mein Postfach gesendet und nur zur Beantwortung Ihrer Anfrage verwendet. Unternehmen und Telefon sind freiwillig.",
    "cookies.title": "Cookie-Einstellungen",
    "cookies.description":
      "Mit Ihrer Einwilligung nutze ich Google Analytics (Google Ireland Ltd.), um zu sehen, welche Teile dieser Seite gelesen werden. Dabei werden Cookies gesetzt und Daten ggf. an Google in den USA übermittelt. Ohne Zustimmung wird nichts geladen; Ihre Wahl können Sie jederzeit über „Cookie-Einstellungen“ unten auf der Seite ändern.",
    "cookies.learnMore": "Details",
    "cookies.showLess": "Details ausblenden",
    "cookies.acceptAll": "Akzeptieren",
    "cookies.decline": "Ablehnen",
    "cookies.close": "Schließen und ablehnen",
    "cookies.essential.title": "Notwendig",
    "cookies.essential.description":
      "Speichert Ihre Cookie-Auswahl (Cookie „user-consent“, 6 Monate) sowie – falls geändert – Sprache und Farbschema (Browser-Speicher). Keine Einwilligung erforderlich.",
    "cookies.analytics.title": "Statistik (Google Analytics 4)",
    "cookies.analytics.description":
      "Anbieter: Google Ireland Ltd. Misst Seitenaufrufe, gelesene Abschnitte und Klicks, ohne Werbefunktionen. Cookies „_ga“ und „_ga_*“, 6 Monate. Übermittlung in die USA möglich (EU-US Data Privacy Framework).",
    "cookies.required": "Immer aktiv",
    "cookies.optional": "Optional",
    "cookies.savePreferences": "Auswahl speichern",
    "cookies.settings": "Cookie-Einstellungen",
    "cookies.privacy": "Datenschutzerklärung",
    "cookies.imprint": "Impressum",
    "common.cancel": "Abbrechen",
    loading: "Lädt...",
    close: "Schließen",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
  availableLanguages?: string[];
  defaultLanguage?: string;
}

export const LanguageProvider = ({
  children,
  availableLanguages = ["en"],
  defaultLanguage = "en",
}: LanguageProviderProps) => {
  const [language, setLanguage] = useState<string>(defaultLanguage);

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language");
    if (savedLanguage && availableLanguages.includes(savedLanguage)) {
      setLanguage(savedLanguage);
    } else if (!availableLanguages.includes(language)) {
      setLanguage(defaultLanguage);
    }
  }, [availableLanguages, defaultLanguage, language]);

  const handleSetLanguage = (newLanguage: string) => {
    if (availableLanguages.includes(newLanguage)) {
      setLanguage(newLanguage);
      localStorage.setItem("language", newLanguage);
    }
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || translations[defaultLanguage]?.[key] || key;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: handleSetLanguage,
        availableLanguages,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};
