"use client";

import Link from "next/link";
import { ArrowRight, Headset, Landmark, ShoppingCart } from "lucide-react";
import { ui, type Project } from "@/data/content";
import { useLang } from "./LanguageProvider";

const covers = [
  { icon: ShoppingCart, tone: "from-emerald-500 to-green-700" },
  { icon: Landmark, tone: "from-green-600 to-primary" },
  { icon: Headset, tone: "from-lime-500 to-emerald-700" },
];

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { tr } = useLang();
  const { icon: Icon, tone } = covers[index % covers.length];
  return (
    <article className="card group relative flex h-full flex-col transition duration-200 hover:-translate-y-2 hover:!border-accent hover:shadow-lg">
      <div aria-hidden className={`cover -mx-6 -mt-6 mb-5 flex h-36 items-center justify-center overflow-hidden rounded-t-xl bg-gradient-to-br ${tone}`}>
        <Icon size={52} strokeWidth={1.5} className="floaty text-white transition-transform duration-300 group-hover:scale-125" />
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-bold text-secondary">0{index + 1}</span>
        <span className="rounded-full bg-accent/30 px-3 py-1 text-xs font-semibold text-primary">{project.industry}</span>
      </div>
      <h3 className="mt-5 text-xl font-semibold text-primary">{project.name}</h3>
      <p className="mt-3 flex-1 text-muted">{tr(project.summary)}</p>
      <dl className="mt-5 space-y-1 border-t border-line pt-4 text-sm">
        <div className="flex gap-2">
          <dt className="font-semibold text-secondary">{tr(ui.role)}:</dt>
          <dd>{project.role}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="font-semibold text-secondary">{tr(ui.duration)}:</dt>
          <dd>{tr(project.duration)}</dd>
        </div>
      </dl>
      {/* after:inset-0 làm cả thẻ có thể bấm được */}
      <Link href={`/projects/${project.slug}`} className="btn btn-outline mt-5 after:absolute after:inset-0">
        {tr(ui.viewCaseStudy)} <ArrowRight size={18} aria-hidden />
      </Link>
    </article>
  );
}
