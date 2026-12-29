import type { Metadata } from "next";
import Image from "next/image";
import { buttonClass } from "@/components/site/button";
import { ContactBand } from "@/components/site/contact-band";

export const metadata: Metadata = {
  title: "Zeus, an AI software engineer",
  description: "Zeus is Cryptic's first product: an AI software engineer built to understand existing code, write new code and refine it.",
  alternates: { canonical: "/projects/zeus" },
};

export default function Zeus() {
  return (
    <>
      <section className="on-dark bg-[#1b0f63] text-white">
        <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-[1.3fr_1fr] lg:py-28">
          <div>
            <h1 className="title-xl">Zeus is an AI software engineer</h1>
            <p className="lede mt-8 max-w-xl text-[#d6d0f5]">
              It is Cryptic&apos;s first product, designed to take on real software engineering work.
            </p>
            <a href="https://zeusai.website" className={`${buttonClass("metal")} mt-9`}>Visit the Zeus website</a>
          </div>
          <Image src="/zeus-logo.png" alt="Zeus logo" width={553} height={599} preload sizes="(min-width: 1024px) 32vw, 80vw" className="h-auto w-full max-w-md rounded-frame lg:justify-self-end" />
        </div>
      </section>
      <section className="band bg-metal text-ink">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-24">
          <h2 className="title-lg">What we are building it to do</h2>
          <dl>
            {[
              ["Understand existing code", "Read a codebase that is already there before changing it."],
              ["Write new code", "Add to a real project, rather than producing isolated snippets."],
              ["Refine what is there", "Help improve code that already works."],
            ].map(([t, d]) => (
              <div key={t} className="border-t border-ink/25 py-8">
                <dt className="title-md">{t}</dt>
                <dd className="mt-2 text-lg text-lead">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <ContactBand title="Need AI built around your business?" />
    </>
  );
}
