"use client";

import { about } from "@/data/content";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function AboutSection() {
  const { tr } = useLang();
  return (
    <section id="about" className="section-anchor section">
      <Reveal className="container-page">
        <SectionHeading label={about.label} title={tr(about.title)} />
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-4">
            {about.paragraphs.map((p) => (
              <p key={p.en}>{tr(p)}</p>
            ))}
          </div>
          <blockquote className="quote-glow flex items-center rounded-2xl bg-primary p-8 md:p-10">
            <p className="text-2xl leading-relaxed font-semibold text-white md:text-3xl">“{tr(about.quote)}”</p>
          </blockquote>
        </div>
        <ul className="stagger mt-12 grid gap-4 md:grid-cols-3">
          {about.highlights.map((h, i) => (
            <li key={h.title} className="card">
              <span className="text-sm font-bold text-secondary">0{i + 1}</span>
              <h3 className="mt-2 text-lg font-semibold text-primary">{h.title}</h3>
              <p className="mt-2 text-muted">{tr(h.text)}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
