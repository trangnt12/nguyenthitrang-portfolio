"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Briefcase, Cpu, Sparkles, Workflow } from "lucide-react";
import { effects, hero, profile } from "@/data/content";
import { useLang } from "./LanguageProvider";

const icons = [Briefcase, Workflow, Cpu];
// vị trí 3 thẻ quanh tâm quỹ đạo
const spots = ["left-1/2 top-0 -translate-x-1/2", "left-0 bottom-[8%]", "right-0 bottom-[8%]"];

export default function HeroSection() {
  const { tr } = useLang();
  const [word, setWord] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setWord((w) => (w + 1) % effects.words.length), 2600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="home" className="section-anchor hero relative overflow-hidden bg-primary text-white">
      <div aria-hidden className="hero-grid absolute inset-0" />
      <span aria-hidden className="blob -top-32 -left-24 bg-emerald-400" />
      <span aria-hidden className="blob top-1/3 -right-32 bg-lime-500 [animation-delay:-6s]" />
      <span aria-hidden className="blob -bottom-48 left-1/3 bg-green-400 [animation-delay:-11s]" />

      <div className="container-page relative grid items-center gap-14 py-16 lg:grid-cols-[1.2fr_1fr] lg:py-24">
        <div className="rise min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-accent">
            <Sparkles size={14} aria-hidden className="twinkle" /> {tr(hero.eyebrow)}
          </p>
          <h1 className="shine mt-5 pb-1 text-4xl leading-tight font-bold tracking-tight text-balance md:text-6xl md:leading-tight">
            {tr(hero.greeting)}
          </h1>
          <p className="mt-3 min-h-16 text-2xl font-semibold text-emerald-300 sm:min-h-9">
            <span key={tr(effects.words[word])} className="word-in inline-block">
              {tr(effects.words[word])}
            </span>
            <span aria-hidden className="caret" />
          </p>
          <p className="mt-4 text-lg font-medium">{tr(hero.intro)}</p>
          <p className="mt-3 text-accent">{tr(hero.sub)}</p>
          <p className="mt-6 border-l-4 border-emerald-400 pl-4 font-semibold">{tr(hero.core)}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/#projects" className="btn btn-glow">
              {tr(hero.explore)} <ArrowRight size={18} aria-hidden />
            </Link>
            <Link href="/#contact" className="btn border border-white/30 text-white hover:bg-white/10">
              {tr(hero.contact)}
            </Link>
          </div>
        </div>

        {profile.portrait ? (
          <Image
            src={profile.portrait}
            alt={tr(hero.visual.alt)}
            width={480}
            height={600}
            priority
            className="floaty mx-auto w-full max-w-md rounded-3xl border border-white/20 object-cover shadow-2xl shadow-emerald-500/30"
          />
        ) : (
          <figure className="mx-auto w-full max-w-md">
            <div className="relative aspect-square">
              <span aria-hidden className="orbit absolute inset-[12%]" />
              <span aria-hidden className="orbit orbit-reverse absolute inset-[27%]" />
              <span aria-hidden className="pulse-core absolute top-1/2 left-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-700 text-2xl font-bold">
                BA
              </span>
              <ol>
                {hero.visual.nodes.map((node, i) => {
                  const Icon = icons[i];
                  return (
                    <li key={node.title} className={`absolute w-[47%] ${spots[i]}`}>
                      <div className="floaty rounded-2xl border border-white/20 bg-white/10 p-3 text-center backdrop-blur-md sm:p-4" style={{ animationDelay: `${-i * 1.8}s` }}>
                        <Icon size={24} aria-hidden className="mx-auto text-emerald-300" />
                        <p className="mt-2 font-semibold">{node.title}</p>
                        <p className="text-xs text-accent">{tr(node.text)}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
            <figcaption className="mt-4 text-center text-xs text-accent/70">{tr(hero.visual.note)}</figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
