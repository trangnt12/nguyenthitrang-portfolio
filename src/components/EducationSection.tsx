"use client";

import { Award, BadgeCheck, GraduationCap, Users } from "lucide-react";
import { education as e } from "@/data/content";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function Title({ icon: Icon, children }: { icon: typeof Award; children: string }) {
  return (
    <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold tracking-wide text-secondary uppercase">
      <Icon size={18} aria-hidden /> {children}
    </h3>
  );
}

export default function EducationSection() {
  const { tr } = useLang();
  return (
    <section id="education" className="section-anchor section">
      <Reveal className="container-page">
        <SectionHeading label={e.label} title={tr(e.title)} />
        <div className="stagger grid gap-4 lg:grid-cols-2">
          <div className="card">
            <Title icon={GraduationCap}>{tr(e.headings.education)}</Title>
            <p className="text-xl font-semibold text-primary">{tr(e.school.name)}</p>
            <p className="mt-2">{tr(e.school.major)}</p>
            <p className="text-muted">{e.school.duration}</p>
            <p className="mt-3 inline-block rounded-md bg-accent/30 px-3 py-1 font-semibold text-primary">{e.school.gpa}</p>
          </div>
          <div className="card">
            <Title icon={BadgeCheck}>{tr(e.headings.certifications)}</Title>
            <p className="text-xl font-semibold text-primary">{e.certification.name}</p>
            <p className="mt-2">{e.certification.issuer}</p>
            <p className="text-muted">{e.certification.date}</p>
          </div>
          <div className="card">
            <Title icon={Award}>{tr(e.headings.awards)}</Title>
            <ul className="divide-y divide-line">
              {e.awards.map((a) => (
                <li key={a.date} className="flex gap-4 py-3 first:pt-0 last:pb-0">
                  <span className="w-16 shrink-0 font-semibold text-secondary">{a.date}</span>
                  <span>{tr(a.name)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <Title icon={Users}>{tr(e.headings.activities)}</Title>
            <p className="text-lg font-semibold text-primary">{tr(e.activity.name)}</p>
            <p className="mt-2 text-muted">
              {e.activity.position} · {e.activity.duration}
            </p>
            <ul className="bullets mt-3">
              {e.activity.items.map((i) => (
                <li key={i.en}>{tr(i)}</li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
