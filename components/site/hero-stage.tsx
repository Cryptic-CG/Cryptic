"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { work } from "@/lib/work";

/** Pick a business, see a site we built for it and an answer its assistant gives. */
export function HeroStage() {
  const [active, setActive] = useState(0);
  const w = work[active];

  return (
    <div>
      <div role="group" aria-label="Choose a type of business" className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:px-0">
        {work.map((item, i) => (
          <button
            key={item.slug}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className="min-h-11 shrink-0 rounded-control px-4 text-ash transition-colors hover:text-white aria-pressed:bg-metal aria-pressed:text-ink"
          >
            {item.industry}
          </button>
        ))}
      </div>

      <div
        className="mt-4 grid overflow-hidden rounded-frame transition-colors duration-700 lg:grid-cols-[1fr_24rem]"
        style={{ background: w.tone.bg, color: w.tone.fg }}
      >
        <Link href={`/demos/${w.slug}`} aria-label={`Open the ${w.name} demo site`} className="relative block pt-5 pl-5 outline-offset-[-6px] sm:pt-10 sm:pl-10">
          <Image
            key={w.slug}
            src={`/work/${w.slug}-desktop.jpg`}
            alt={`${w.name} website homepage`}
            width={1440}
            height={900}
            preload={active === 0}
            sizes="(min-width: 1344px) 900px, (min-width: 1024px) 65vw, 95vw"
            className="wipe aspect-[16/10] h-auto w-full rounded-tl-lg object-cover object-top-left"
          />
        </Link>
        <div className="flex flex-col justify-end gap-8 p-5 sm:p-10 lg:p-8" aria-live="polite">
          <div key={w.slug} className="flex flex-col gap-3">
            <p className="arrive max-w-[90%] self-end rounded-2xl rounded-br-md px-4 py-2.5 leading-snug" style={{ background: w.tone.accent, color: w.tone.accentFg }}>
              <span className="sr-only">Customer: </span>
              {w.chat.ask}
            </p>
            <p className="arrive max-w-[95%] self-start rounded-2xl rounded-bl-md bg-white px-4 py-2.5 leading-snug text-ink [animation-delay:250ms]">
              <span className="sr-only">Assistant: </span>
              {w.chat.answer}
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-medium tracking-tight">{w.name}</p>
            <p className="mt-1 opacity-85">Demo site and assistant by Cryptic</p>
            <Link href={`/demos/${w.slug}`} className="text-link mt-3 inline-block py-1">
              Open the demo site
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
