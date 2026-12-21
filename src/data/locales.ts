export const locales = {
  es: { path: "/", label: "Español", region: "es_ES" },
  en: { path: "/en/", label: "English", region: "en_GB" },
  it: { path: "/it/", label: "Italiano", region: "it_IT" },
} as const;
export type Language = keyof typeof locales;
export const languages = Object.keys(locales) as Language[];
