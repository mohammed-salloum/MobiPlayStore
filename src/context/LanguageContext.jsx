// This context manages the application's language (i18n)
// and text direction (LTR/RTL).

import { useState, useEffect } from "react";
import i18n from "../i18n/i18n";
import { LanguageContext } from "./LanguageContextValue";

/**
 * Detect the language based on the domain.
 * Returns 'ar' for Arabic domains, 'en' for English, or defaults to 'en'.
 */
function detectLanguageFromDomain() {
  try {
    const hostname = window.location.hostname.toLowerCase();
    const domainLangMap = {
      "syr.web.app": "ar",
      "us.web.app": "en",
    };

    for (const key in domainLangMap) {
      if (hostname.includes(key)) return domainLangMap[key];
    }

    return "en";
  } catch (err) {
    console.error("Error detecting language from domain:", err);
    return "en";
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("app-language") || detectLanguageFromDomain();
  });

  const changeLanguage = (lang) => {
    if (lang !== "ar" && lang !== "en") return;

    setLanguage(lang);
    localStorage.setItem("app-language", lang);
    i18n.changeLanguage(lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  };

  useEffect(() => {
    i18n.changeLanguage(language);
    document.documentElement.setAttribute("dir", language === "ar" ? "rtl" : "ltr");
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}