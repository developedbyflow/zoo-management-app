import type { TFunction } from "i18next";

export type LanguageContextType = {
  currentLanguage: string;
  changeLanguage: (lang: string) => void;
  t: TFunction;
  supportedLanguages: { code: string; name: string; flag: string }[];
};
