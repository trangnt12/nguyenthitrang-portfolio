"use client";

import { ui } from "@/data/content";
import { useLang } from "./LanguageProvider";

export default function LanguageSwitcher() {
  const { lang, setLang, tr } = useLang();
  return (
    <div role="group" aria-label={tr(ui.language)} className="flex rounded-full border border-line bg-surface p-0.5">
      {(["vi", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase transition-colors ${
            lang === code ? "bg-primary text-white" : "text-muted hover:text-primary"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
