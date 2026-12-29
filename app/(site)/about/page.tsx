import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactBand } from "@/components/site/contact-band";
import { LogoMark } from "@/components/site/logo";

export const metadata: Metadata = {
  title: "About our studio",
  description: "Cryptic is an independent digital studio building websites, AI systems and useful software, with attention to the details.",
  alternates: { canonical: "/about" },
};

const values = [
  ["Useful comes first", "A feature earns its place by helping your customers or saving your team time. If it does neither, we will suggest leaving it out."],
  ["Details are the work", "Clear words, quick pages and forms that behave. Small things decide whether people trust what they are looking at."],
  ["Honest about what we make", "We label demonstrations as demonstrations and tell you what a tool can't do. That matters most with AI."],
  ["Built to last", "We use widely supported technology and keep the code tidy, so your site can grow without starting again."],
];

export default function About() {
  return (
    <>
      <section className="on-dark overflow-hidden bg-ink text-metal">
        <div className="wrap relative pt-14 pb-24 sm:pt-24 lg:pb-40">
          <LogoMark className="absolute -right-24 -bottom-28 hidden h-[36rem] w-auto text-coal lg:block" />
          <h1 className="title-xl relative max-w-[14ch]">A small studio with a <span className="whitespace-nowrap">long-term</span> view</h1>
          <p className="lede relative mt-8 max-w-xl text-ash">
            Cryptic is an independent studio. We design and build websites, AI assistants and software that people find
            useful.
          </p>
        </div>
      </section>

      <section className="band bg-metal text-ink">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-24">
          <h2 className="title-lg">How we think about the work</h2>
          <div className="max-w-prose space-y-6 text-xl leading-relaxed">
            <p>
              We work on things we find interesting and genuinely useful. That means shipping real tools and taking the time
              to get the details right, rather than chasing every trend.
            </p>
            <p>
              For a client, it means starting with the business problem. Sometimes the answer is a new website. Sometimes it
              is a better page, or an assistant that takes care of the same ten questions every day.
            </p>
          </div>
        </div>
      </section>

      <section className="band bg-plate text-ink">
        <div className="wrap">
          <h2 className="title-lg">What we hold ourselves to</h2>
          <dl className="mt-14 grid gap-x-20 md:grid-cols-2">
            {values.map(([name, text]) => (
              <div key={name} className="border-t border-ink/25 py-9">
                <dt className="title-md">{name}</dt>
                <dd className="mt-3 max-w-prose text-lg text-lead">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-[#1b0f63] text-white">
        <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-[1.4fr_1fr] lg:py-28">
          <div>
            <h2 className="title-lg">We build our own products too</h2>
            <p className="lede mt-6 max-w-xl text-[#d6d0f5]">
              Zeus is an AI software engineer and Cryptic&apos;s first product. Building it teaches us where AI is dependable,
              where it isn&apos;t, and how to make it useful in real work.
            </p>
            <Link href="/projects/zeus" className="text-link mt-6 inline-block py-1 text-lg">Read about Zeus</Link>
          </div>
          <Image src="/zeus-logo.png" alt="Zeus logo" width={553} height={599} sizes="(min-width: 1024px) 24vw, 60vw" className="h-auto w-full max-w-xs rounded-frame lg:justify-self-end" />
        </div>
      </section>

      <ContactBand />
    </>
  );
}
