"use client";

import { footer, profile } from "@/data/content";
import { useLang } from "./LanguageProvider";

export default function Footer() {
  const { tr } = useLang();
  return (
    <footer className="border-t border-line bg-surface text-sm text-muted">
      <div className="container-page flex flex-col gap-4 py-8 pb-20 md:flex-row md:justify-between">
        <div>
          <p>{tr(footer.credit)}</p>
          <p>{tr(footer.rights)}</p>
        </div>
        <address className="flex flex-col gap-1 not-italic md:items-end">
          <a href={`mailto:${profile.email}`} className="break-all hover:text-primary">{profile.email}</a>
          <a href={`tel:${profile.phone}`} className="hover:text-primary">{profile.phone}</a>
          <span>{tr(profile.location)}</span>
        </address>
      </div>
    </footer>
  );
}
