"use client";

import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { projects, ui, type Block } from "@/data/content";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";

function BlockBody({ block }: { block: Block }) {
  const { tr } = useLang();
  switch (block.type) {
    case "text":
      return (
        <div className="max-w-3xl space-y-4 text-lg">
          {block.paragraphs.map((p) => (
            <p key={p.en}>{tr(p)}</p>
          ))}
        </div>
      );
    case "list":
      return (
        <div className="card max-w-3xl">
          <ul className="bullets">
            {block.items.map((d) => (
              <li key={d.en}>{tr(d)}</li>
            ))}
          </ul>
        </div>
      );
    case "cards": {
      const n = block.items.length;
      const cols = n === 2 ? "" : n % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3";
      return (
        <ul className={`stagger grid gap-4 sm:grid-cols-2 ${cols}`}>
          {block.items.map((item, i) => (
            <li key={item.title.en} className="card">
              <span className="text-sm font-bold text-secondary">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-semibold text-primary">{tr(item.title)}</h3>
              {item.text && <p className="mt-2 text-muted">{tr(item.text)}</p>}
            </li>
          ))}
        </ul>
      );
    }
    case "flow":
      return (
        <figure>
          <ol className="stagger grid gap-8 md:grid-cols-4">
            {block.steps.map((step, i) => (
              <li key={step} className="relative flex min-h-20 items-center justify-center rounded-xl border border-accent bg-surface p-4 text-center text-sm font-semibold text-primary">
                {step}
                {i < block.steps.length - 1 && (
                  <>
                    <ArrowDown size={18} aria-hidden className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-secondary md:hidden" />
                    {(i + 1) % 4 !== 0 && (
                      <ArrowRight size={18} aria-hidden className="absolute top-1/2 -right-[25px] hidden -translate-y-1/2 text-secondary md:block" />
                    )}
                  </>
                )}
              </li>
            ))}
          </ol>
          <figcaption className="mt-5 text-sm text-muted">{tr(block.note)}</figcaption>
        </figure>
      );
    case "deliverables":
      return (
        <ul className="stagger grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {block.items.map((d) => (
            <li key={d.code} className="card">
              <p className="text-lg font-bold text-primary">{d.code}</p>
              <p className="text-sm text-muted">{d.name}</p>
            </li>
          ))}
        </ul>
      );
  }
}

export default function ProjectDetail({ slug }: { slug: string }) {
  const { tr } = useLang();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  const facts = [
    { label: ui.role, value: project.role },
    { label: ui.company, value: project.company },
    ...(project.client ? [{ label: ui.client, value: project.client }] : []),
    { label: ui.duration, value: tr(project.duration) },
    { label: ui.platform, value: tr(project.platform) },
    { label: ui.industry, value: project.industry },
  ];

  return (
    <article>
      <header className="border-b border-line bg-surface">
        <div className="container-page py-12 md:py-16">
          <Link href="/#projects" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-primary">
            <ArrowLeft size={16} aria-hidden /> {tr(ui.backToProjects)}
          </Link>
          <h1 className="mt-6 max-w-3xl text-3xl font-bold tracking-tight text-balance text-primary md:text-5xl">{project.name}</h1>
          <p className="mt-4 max-w-3xl text-lg text-muted">{tr(project.summary)}</p>
          <dl className="mt-8 grid grid-cols-2 gap-5 border-t border-line pt-6 md:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label.en}>
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">{tr(f.label)}</dt>
                <dd className="mt-1 font-semibold text-primary">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="container-page space-y-14 py-14 md:py-20">
        {project.blocks.map((block) => (
          <section key={`${project.slug}-${block.title.en}`}>
            <Reveal>
              <h2 className="mb-6 text-2xl font-bold text-primary">{tr(block.title)}</h2>
              <BlockBody block={block} />
            </Reveal>
          </section>
        ))}

        <nav className="flex flex-col justify-between gap-4 border-t border-line pt-8 sm:flex-row">
          <Link href="/#projects" className="btn btn-outline">
            <ArrowLeft size={18} aria-hidden /> {tr(ui.backToProjects)}
          </Link>
          <Link href={`/projects/${next.slug}`} className="btn btn-primary">
            {tr(ui.nextProject)}: {next.name.split(" – ")[0]} <ArrowRight size={18} aria-hidden />
          </Link>
        </nav>
      </div>
    </article>
  );
}
