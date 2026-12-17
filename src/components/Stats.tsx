"use client";

import { useEffect, useRef, useState } from "react";
import { effects } from "@/data/content";
import { useLang } from "./LanguageProvider";

function CountUp({ value, decimals }: { value: number; decimals: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(Math.max((now - start) / 1400, 0), 1);
        setN(value * (1 - (1 - p) ** 3));
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{n.toFixed(decimals)}</span>;
}

export default function Stats() {
  const { tr } = useLang();
  return (
    <div className="border-b border-line bg-surface">
      <dl className="container-page grid grid-cols-2 gap-6 py-10 lg:grid-cols-4">
        {effects.stats.map((s) => (
          <div key={s.label.en} className="flex flex-col-reverse text-center">
            <dt className="mt-1 text-sm text-muted">{tr(s.label)}</dt>
            <dd className="grad-text text-4xl font-bold md:text-5xl">
              <CountUp value={s.value} decimals={s.decimals} />
            </dd>
          </div>
        ))}
      </dl>
      <div className="marquee border-t border-line bg-primary py-4 text-white">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-10 pr-10">
              {effects.marquee.map((m) => (
                <li key={m} className="flex items-center gap-10 font-semibold whitespace-nowrap">
                  {m} <span aria-hidden className="text-emerald-300">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
