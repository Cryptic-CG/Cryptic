"use client";

import { useEffect, useRef, useState } from "react";
import { LOGO_RING, LOGO_STAR } from "@/lib/logo-path";

export type Principle = { name: string; text: string; drawing: string };

/** Corners of the ring, marked while it is being drawn. */
const corners = [[282, 12], [547, 178], [442, 238], [282, 138], [121, 244], [121, 414], [282, 520], [442, 420], [547, 480], [282, 646], [19, 478], [19, 180]];

/** The logo at one of four stages of being made: core, drawing, half finished, finished. */
function MarkStage({ stage, className = "" }: { stage: number; className?: string }) {
  const on = (show: boolean) => `transition-opacity duration-700 ease-settle motion-reduce:transition-none ${show ? "opacity-100" : "opacity-0"}`;
  return (
    <svg viewBox="-20 -28 606 714" className={className} fill="none" stroke="currentColor" aria-hidden="true">
      <g strokeWidth="1" className={`text-white/30 ${on(stage === 1)}`}>
        <path d="M282 -28V686M-20 334H586M19 -28V686M547 -28V686M-20 12H586M-20 646H586" />
        <circle cx="282" cy="334" r="106" />
      </g>
      <path
        d={LOGO_RING}
        pathLength={1}
        strokeWidth="2"
        strokeDasharray="1"
        strokeDashoffset={stage >= 1 ? 0 : 1}
        className={`transition-[stroke-dashoffset,opacity] duration-1000 ease-settle motion-reduce:transition-none ${stage === 1 ? "opacity-100" : "opacity-0"}`}
      />
      <g fill="#050505" strokeWidth="2" className={on(stage === 1)}>
        {corners.map(([x, y]) => <rect key={`${x}-${y}`} x={x - 5} y={y - 5} width="10" height="10" />)}
      </g>
      <path d={LOGO_RING} strokeWidth="2" strokeDasharray="9 9" className={on(stage === 2)} style={{ clipPath: "inset(0 0 0 50%)" }} />
      <path
        d={LOGO_RING}
        fill="currentColor"
        stroke="none"
        className="transition-[clip-path] duration-1000 ease-settle motion-reduce:transition-none"
        style={{ clipPath: `inset(0 ${stage >= 3 ? 0 : stage === 2 ? 50 : 100}% 0 0)` }}
      />
      <path d={LOGO_STAR} fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Our principles, with the logo being built beside them as each one is read. */
export function Principles({ items }: { items: Principle[] }) {
  const [stage, setStage] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const rows = [...list.current!.children];
    const watch = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setStage(rows.indexOf(e.target))),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    rows.forEach((r) => watch.observe(r));
    return () => watch.disconnect();
  }, []);

  return (
    <div className="grid lg:grid-cols-[1fr_1.25fr] lg:gap-24">
      <div className="hidden lg:block">
        <div className="sticky top-24 flex h-[calc(100svh-7rem)] max-h-[44rem] flex-col justify-center">
          <MarkStage stage={stage} className="min-h-0 w-full flex-1" />
          <p key={stage} aria-hidden="true" className="arrive mt-6 text-center text-lg text-ash">{items[stage].drawing}</p>
        </div>
      </div>
      <ol ref={list}>
        {items.map((p, i) => (
          <li key={p.name} className="border-t border-white/25 py-12 lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center lg:py-16 lg:first:border-t-0">
            <MarkStage stage={i} className="mb-8 h-36 w-auto lg:hidden" />
            <h3 className="title-lg">{p.name}</h3>
            <p className="lede mt-5 max-w-xl text-ash">{p.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
