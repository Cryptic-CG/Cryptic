import Link from "next/link";
import { LogoMark } from "@/components/site/logo";
import type { Work } from "@/lib/work";

// target="_top": the homepage shows a demo in a frame, and these must leave it.
/** Shown above every demo so nobody mistakes it for a real business. */
export function DemoBar({ work }: { work: Work }) {
  return (
    <aside aria-label="About this demo" className="on-dark bg-ink font-sans text-sm text-metal">
      <div className="mx-auto flex min-h-11 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link target="_top" href="/demos" className="inline-flex min-h-11 items-center gap-2.5 hover:text-white">
          <LogoMark className="h-5 w-auto" />
          All demos
        </Link>
        <p className="hidden text-ash md:block">Demo site by Cryptic. {work.name} is not a real business.</p>
        <Link target="_top" href="/contact" className="text-link inline-flex min-h-11 items-center hover:text-white">
          Get a site like this
        </Link>
      </div>
    </aside>
  );
}

export function DemoOutro({ work }: { work: Work }) {
  return (
    <footer className="on-dark bg-ink py-20 font-sans text-metal">
      <div className="mx-auto grid max-w-7xl items-end gap-8 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <LogoMark className="h-10 w-auto" />
          <h2 className="title-lg mt-8 max-w-2xl">Want something like this for your business?</h2>
        </div>
        <div>
          <p className="text-ash">
            {work.name} is a fictional business Cryptic created to show what a {work.industry.toLowerCase()} website can
            do. Its address, prices, people and hours are invented.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <Link
              target="_top"
              href="/contact"
              className="inline-flex min-h-12 items-center rounded-control bg-metal px-6 font-medium text-ink hover:bg-white"
            >
              Start a project
            </Link>
            <Link target="_top" href="/demos" className="text-link">
              See the other demos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
