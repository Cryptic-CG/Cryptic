import Link from "next/link";
import { nav, site } from "@/lib/site";
import { work } from "@/lib/work";
import { LogoMark } from "./logo";

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-ash">
      <div className="wrap"><hr className="border-white/15" /></div>
      <div className="wrap grid gap-12 pt-16 pb-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.2fr]">
        <div className="max-w-sm">
          <LogoMark className="h-14 w-auto text-metal" />
          <p className="mt-6 text-lg text-metal">Digital experiences. Intelligent solutions.</p>
          <p className="mt-2">Websites, AI chatbots and custom AI tools for businesses.</p>
        </div>
        <FooterList title="Pages" links={nav} />
        <FooterList title="Demo sites" links={work.map((w) => ({ href: `/demos/${w.slug}`, label: w.industry }))} />
        <div>
          <h2 className="font-medium text-metal">Contact</h2>
          <a href={`mailto:${site.email}`} className="text-link mt-4 inline-block break-all hover:text-white">
            {site.email}
          </a>
          <p className="mt-6">
            <Link href="/projects/zeus" className="text-link hover:text-white">
              Zeus, our AI software engineer
            </Link>
          </p>
        </div>
      </div>
      <p className="wrap pb-10 text-sm">© 2026 Cryptic. All rights reserved.</p>
    </footer>
  );
}

function FooterList({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-medium text-metal">{title}</h2>
      <ul className="mt-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} prefetch={l.href.startsWith("/demos/") ? false : undefined} className="inline-block py-1.5 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
