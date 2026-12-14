import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "ta" | "en";
type Ctx = { lang: Lang; setLang: (l: Lang) => void };
const LangContext = createContext<Ctx>({ lang: "ta", setLang: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ta");
  useEffect(() => {
    const saved = window.localStorage.getItem("ml-lang");
    if (saved === "en" || saved === "ta") setLangState(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    window.localStorage.setItem("ml-lang", l);
  };
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** t("English", "தமிழ்") picks the text for the current language. */
export function useT() {
  const { lang } = useLang();
  return (en: string, ta: string) => (lang === "ta" ? ta : en);
}
