"use client";

import { projects, projectsSection as s } from "@/data/content";
import { useLang } from "./LanguageProvider";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function ProjectsSection() {
  const { tr } = useLang();
  return (
    <section id="projects" className="section-anchor section">
      <Reveal className="container-page">
        <SectionHeading label={s.label} title={tr(s.title)} subtitle={tr(s.subtitle)} />
        <ul className="stagger grid gap-5 lg:grid-cols-3">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <ProjectCard project={p} index={i} />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
