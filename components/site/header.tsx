"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/site";
import { ButtonLink } from "./button";
import { Logo } from "./logo";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const current = (href: string) => path === href || path.startsWith(`${href}/`);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="on-dark sticky top-0 z-40 bg-ink text-metal">
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label="Cryptic, home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current(item.href) ? "page" : undefined}
              className="rounded-control px-4 py-2.5 text-ash transition-colors hover:text-white aria-[current=page]:text-white"
            >
              {item.label}
            </Link>
          ))}
          <ButtonLink href="/contact" className="ml-4 min-h-11! px-5!">
            Start a project
          </ButtonLink>
        </nav>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="-mr-3 min-h-11 px-3 font-medium md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-18 bottom-0 overflow-y-auto bg-ink md:hidden"
      >
        <nav aria-label="Mobile" className="wrap flex min-h-full flex-col justify-between gap-10 pt-6 pb-10">
          <ul>
            {nav.map((item) => (
              <li key={item.href} className="border-b border-white/15">
                <Link
                  href={item.href}
                  aria-current={current(item.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="block py-5 font-display text-4xl tracking-tight aria-[current=page]:text-ash"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div onClick={() => setOpen(false)}>
            <ButtonLink href="/contact" className="w-full">
              Start a project
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
