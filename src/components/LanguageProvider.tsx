"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { L, Lang } from "@/data/content";

type Ctx = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  switching: boolean;
  tr: <T>(value: L<T>) => T;
};

const LanguageContext = createContext<Ctx | null>(null);
const KEY = "portfolio-lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setState] = useState<Lang>("vi");
  const [switching, setSwitching] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "en") setState("en");
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback(
    (next: Lang) => {
      if (next === lang) return;
      try {
        localStorage.setItem(KEY, next);
      } catch {}
      setSwitching(true);
      window.setTimeout(() => {
        setState(next);
        setSwitching(false);
      }, 160);
    },
    [lang],
  );

  const tr = useCallback(<T,>(value: L<T>) => value[lang], [lang]);

  return <LanguageContext.Provider value={{ lang, setLang, switching, tr }}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
