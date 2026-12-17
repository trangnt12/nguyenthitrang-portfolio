"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { ui } from "@/data/content";
import { useLang } from "./LanguageProvider";

export default function BackToTop() {
  const { tr } = useLang();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label={tr(ui.backToTop)}
      className="fixed right-4 bottom-4 z-30 rounded-full border border-accent/60 bg-primary p-3 text-white shadow-lg transition-colors hover:bg-secondary"
    >
      <ArrowUp size={20} aria-hidden />
    </button>
  );
}
