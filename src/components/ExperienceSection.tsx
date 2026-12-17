"use client";

import { ChevronDown } from "lucide-react";
import { experience, ui } from "@/data/content";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function ExperienceSection() {
  const { tr } = useLang();
  return (
    <section id="experience" className="section-anchor section bg-surface">
      <div className="container-page">
        <SectionHeading label={experience.label} title={tr(experience.title)} />
        <ol className="relative ml-1.5 space-y-10 border-l-2 border-accent">
          {experience.items.map((job) => (
            <li key={job.id} className="relative pl-6 md:pl-10">
              <span aria-hidden className="absolute top-2 -left-[7px] h-3.5 w-3.5 rounded-full border-2 border-surface bg-emerald-500 ring-2 ring-accent pulse-dot" />
              <Reveal className="grid gap-4 lg:grid-cols-[220px_1fr] lg:gap-10">
                <div>
                  <p className="font-semibold text-secondary">{tr(job.duration)}</p>
                  <p className="mt-1 text-2xl font-bold text-primary">{job.short}</p>
                </div>
                <article className="card !bg-bg">
                  <h3 className="text-xl font-semibold text-primary">{job.position}</h3>
                  <p className="mt-1 text-sm font-medium text-muted">{job.company}</p>
                  <dl className="mt-4 space-y-1 text-sm">
                    {job.meta.map((m) => (
                      <div key={m.label.en} className="flex flex-wrap gap-x-2">
                        <dt className="font-semibold text-secondary">{tr(m.label)}:</dt>
                        <dd>{tr(m.value)}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-4">{tr(job.summary)}</p>
                  <details className="group mt-5" open={job.id === experience.items[0].id}>
                    <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-primary hover:border-secondary">
                      {tr(ui.responsibilities)} ({job.duties.length})
                      <ChevronDown size={16} aria-hidden className="transition-transform group-open:rotate-180" />
                    </summary>
                  <ul className="bullets stagger-open mt-3">
                    {job.duties.map((d) => (
                      <li key={d.en}>{tr(d)}</li>
                    ))}
                  </ul>
                  </details>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
