import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enStrings from "./locales/en.json";
import psStrings from "./locales/ps.json";
import noStrings from "./locales/no.json";
import faStrings from "./locales/fa.json";
import zhStrings from "./locales/zh.json";
type Resource = {
  translation: any;
  caption: string;
  localCaption: string;
};

type Resources = {
  [key: string]: Resource;
};

// the translations
export const resources: Resources = {
  en: { translation: enStrings, caption: "English", localCaption: "English" },
  ps: { translation: psStrings, caption: "پښتو", localCaption: "پښتو" },
  no: { translation: noStrings, caption: "Norsk", localCaption: "Norsk" },
  fa: { translation: faStrings, caption: "فارسی", localCaption: "فارسی" },
  zh: { translation: zhStrings, caption: "中文", localCaption: "中文" },

};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: getDefaultLang(),
    debug: false,
    // keySeparator: ".",

    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export function getLanguageDirection(lang: string): "rtl" | "ltr" {
  return ["ps", "fa"].includes(lang) ? "rtl" : "ltr";
}

export function getLocalCaption(lang: string): string | null {
  return resources[lang] ? resources[lang].localCaption : null;
}

export function getLanguages(): string[] {
  return Object.keys(resources);
}

export function getLocalizedRoute(lang: string, route: "projects"): string {
  return resources[lang]?.translation?.routes?.[route] ||
    resources.en.translation.routes[route];
}

export function getDefaultLang(): string {
  return "en";
}

export default i18n;
