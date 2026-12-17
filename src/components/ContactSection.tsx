"use client";

import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { contact, profile, ui } from "@/data/content";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";

export default function ContactSection() {
  const { tr } = useLang();
  const rows = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: tr(contact.phone), value: profile.phone, href: `tel:${profile.phone}` },
    { icon: MapPin, label: tr(contact.location), value: tr(profile.location) },
  ];
  return (
    <section id="contact" className="section-anchor section bg-primary text-white">
      <Reveal className="container-page grid gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow !text-accent">{contact.label}</p>
          <h2 className="mt-3 text-3xl font-bold text-balance md:text-4xl">{tr(contact.title)}</h2>
          <p className="mt-5 text-accent">{tr(contact.text)}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={`mailto:${profile.email}`} className="btn bg-white text-primary hover:bg-accent">
              <Mail size={18} aria-hidden /> {tr(contact.email)}
            </a>
            <a href="#home" className="btn border border-accent/60 text-white hover:bg-white/10">
              <ArrowUp size={18} aria-hidden /> {tr(ui.backToTop)}
            </a>
          </div>
        </div>
        <ul className="space-y-3">
          {rows.map(({ icon: Icon, label, value, href }) => (
            <li key={label} className="flex items-center gap-4 rounded-xl border border-white/15 p-5">
              <Icon size={22} aria-hidden className="shrink-0 text-accent" />
              <div className="min-w-0">
                <p className="text-xs tracking-wide text-accent uppercase">{label}</p>
                {href ? (
                  <a href={href} className="font-semibold break-all underline-offset-4 hover:underline">
                    {value}
                  </a>
                ) : (
                  <p className="font-semibold">{value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
