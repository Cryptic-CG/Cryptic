"use client";

import Image from "next/image";
import { useState } from "react";

/** One photo, with the "before" side dulled in CSS. The page says so. */
export function BeforeAfter({ src, alt }: { src: string; alt: string }) {
  const [at, setAt] = useState(50);
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-black select-none sm:aspect-[16/9]">
      <Image src={src} alt={alt} fill sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}>
        <Image src={src} alt="" fill sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover blur-[1px] brightness-[1.5] contrast-[0.72] saturate-[0.4] sepia-[0.2]" />
      </div>
      <span className="absolute top-4 left-4 bg-black/75 px-3 py-1.5 font-medium">Before</span>
      <span className="absolute top-4 right-4 bg-black/75 px-3 py-1.5 font-medium">After</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${at}%` }}>
        <span className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full bg-white text-black">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
          </svg>
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={at}
        onChange={(e) => setAt(Number(e.target.value))}
        aria-label="Compare before and after"
        aria-valuetext={`${at}% before, ${100 - at}% after`}
        className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
