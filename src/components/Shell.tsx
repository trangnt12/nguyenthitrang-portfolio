"use client";

import { ui } from "@/data/content";
import { useLang } from "./LanguageProvider";
import Effects from "./Effects";
import BackToTop from "./BackToTop";
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function Shell({ children }: { children: React.ReactNode }) {
  const { tr, switching } = useLang();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-white">
        {tr(ui.skip)}
      </a>
      <Effects />
      <Navbar />
      <div className={`transition-opacity duration-150 ${switching ? "opacity-0" : "opacity-100"}`}>
        <main id="main">{children}</main>
        <Footer />
      </div>
      <BackToTop />
    </>
  );
}
