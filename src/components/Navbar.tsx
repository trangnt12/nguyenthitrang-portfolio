"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, profile, ui } from "@/data/content";
import { useLang } from "./LanguageProvider";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const { tr } = useLang();
  const pathname = usePathname();
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    if (pathname !== "/") {
      setActive(pathname.startsWith("/projects") ? "projects" : "");
      return;
    }
    const onScroll = () => {
      let current = "home";
      for (const { id } of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atBottom ? "contact" : current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = (mobile: boolean) =>
    nav.map(({ id, label }) => (
      <li key={id}>
        <Link
          href={`/#${id}`}
          onClick={() => setOpen(false)}
          aria-current={active === id ? "location" : undefined}
          className={`block rounded-md px-3 text-sm font-medium transition-colors ${mobile ? "py-3" : "py-2"} ${
            active === id ? "bg-accent/30 text-primary" : "text-muted hover:text-primary"
          }`}
        >
          {tr(label)}
        </Link>
      </li>
    ));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
      <nav aria-label={tr(ui.mainNav)} className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/#home" className="whitespace-nowrap font-bold text-primary">
          {tr(profile.name)}
        </Link>
        <div className="flex items-center gap-3">
          <ul className="hidden items-center gap-1 lg:flex">{links(false)}</ul>
          <LanguageSwitcher />
          <button
            type="button"
            className="rounded-md p-2 text-primary lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={tr(open ? ui.closeMenu : ui.openMenu)}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-menu" className="container-page border-t border-line py-2 lg:hidden">
          {links(true)}
        </ul>
      )}
    </header>
  );
}
