import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactBand } from "@/components/site/contact-band";
import { demoStack, work } from "@/lib/work";

export const metadata: Metadata = {
  title: "Our work: website and AI demos",
  description: "Five working demo websites by Cryptic, each with its own assistant: restaurant, auto detailing, real estate, barbershop and home services.",
  alternates: { canonical: "/demos" },
};

export default function Demos() {
  return (
    <>
      <section className="on-dark bg-ink pt-14 pb-20 text-metal sm:pt-24">
        <div className="wrap grid items-end gap-8 lg:grid-cols-[1.6fr_1fr]">
          <h1 className="title-xl">Open our work and try it</h1>
          <p className="lede text-ash">
            Five complete websites, each with a working assistant. We built them as demonstrations, so the businesses,
            people and prices are fictional.
          </p>
        </div>
      </section>

      {work.map((w, i) => (
        <section key={w.slug} id={w.slug} aria-labelledby={`${w.slug}-name`} style={{ background: w.tone.bg, color: w.tone.fg }} className="overflow-hidden">
          <div className={`wrap grid items-center gap-12 py-16 lg:gap-20 lg:py-28 ${i % 2 ? "lg:grid-cols-[1fr_1.45fr]" : "lg:grid-cols-[1.45fr_1fr]"}`}>
            <Link
              href={`/demos/${w.slug}`}
              prefetch={false}
              aria-label={`Open the ${w.name} demo site`}
              className={`relative block pr-[12%] pb-[8%] ${i % 2 ? "lg:order-last" : ""}`}
            >
              <Image src={`/work/${w.slug}-desktop.jpg`} alt={`${w.name} homepage on a computer`} width={1440} height={900} preload={i === 0} sizes="(min-width: 1024px) 50vw, 85vw" className="h-auto w-full rounded-lg shadow-[0_24px_60px_rgb(0_0_0/0.35)]" />
              <Image src={`/work/${w.slug}-phone.jpg`} alt={`${w.name} homepage on a phone`} width={390} height={780} sizes="(min-width: 1024px) 13vw, 24vw" className="absolute right-0 bottom-0 h-auto w-[23%] rounded-[clamp(0.6rem,1.6vw,1.4rem)] border-[clamp(3px,0.45vw,6px)] border-ink shadow-[0_18px_40px_rgb(0_0_0/0.45)]" />
            </Link>
            <div>
              <h2 id={`${w.slug}-name`} className="title-lg">{w.name}</h2>
              <p className="mt-2 text-lg opacity-85">{w.industry} demonstration</p>
              <p className="mt-6 text-lg leading-relaxed">{w.problem}</p>
              <ul className="mt-5 list-disc pl-5 text-lg">
                {w.includes.map((f) => <li key={f}>{f}</li>)}
                <li>Assistant that answers common questions</li>
              </ul>
              <p className="mt-5 opacity-85">Built with {demoStack.join(", ")}</p>
              <Link
                href={`/demos/${w.slug}`}
                prefetch={false}
                style={{ background: w.tone.accent, color: w.tone.accentFg }}
                className="mt-8 inline-flex min-h-12 items-center rounded-control px-6 font-medium transition-opacity hover:opacity-85"
              >
                Open {w.name}
              </Link>
            </div>
          </div>
        </section>
      ))}

      <section className="band bg-metal text-ink">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
          <Image src="/zeus-logo.png" alt="Zeus logo" width={553} height={599} sizes="(min-width: 1024px) 28vw, 60vw" className="h-auto w-full max-w-sm rounded-frame" />
          <div>
            <h2 className="title-lg">Zeus, our own product</h2>
            <p className="lede mt-6 max-w-2xl text-lead">
              Zeus is an AI software engineer. We are building it to understand existing codebases, write new code and
              refine what is already there.
            </p>
            <Link href="/projects/zeus" className="text-link mt-6 inline-block py-1 text-lg">Read about Zeus</Link>
          </div>
        </div>
      </section>

      <ContactBand title="Which one is closest to what you need?" text="Tell us what you would keep and what you would change. We will design yours around your own business, content and customers." />
    </>
  );
}
