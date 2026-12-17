"use client";

import { skills } from "@/data/content";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function SkillsSection() {
  const { tr } = useLang();
  return (
    <section id="skills" className="section-anchor section bg-surface">
      <Reveal className="container-page">
        <SectionHeading label={skills.label} title={tr(skills.title)} />
        <div className="stagger grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.groups.map((g) => (
            <div key={g.title.en} className="card !bg-bg">
              <h3 className="font-semibold text-primary">{tr(g.title)}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item.en} className="chip">
                    {tr(item)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
