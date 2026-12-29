"use client";

import { useEffect, useRef, useState } from "react";
import { Assistant } from "@/components/assistant";
import type { WorkSlug } from "@/lib/work";

export function FloatingAssistant({ slug, accent, accentFg }: { slug: WorkSlug; accent: string; accentFg: string }) {
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector("input")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <aside aria-label="Chat assistant" className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-3 font-sans sm:right-6 sm:bottom-6">
      <div ref={panel} id="demo-assistant" hidden={!open}>
        {used && (
          <Assistant
            slug={slug}
            accent={accent}
            accentFg={accentFg}
            className="h-[min(34rem,calc(100dvh-7rem))] w-[min(23rem,calc(100vw-2rem))] rounded-frame shadow-[0_18px_50px_rgb(0_0_0/0.35)]"
          />
        )}
      </div>
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="demo-assistant"
        onClick={() => {
          setUsed(true);
          setOpen(!open);
        }}
        style={{ background: accent, color: accentFg }}
        className="min-h-12 rounded-full px-5 font-medium shadow-[0_8px_24px_rgb(0_0_0/0.3)] outline-white"
      >
        {open ? "Close chat" : "Ask a question"}
      </button>
    </aside>
  );
}
