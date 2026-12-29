import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AssistantShowcase } from "@/components/site/assistant-showcase";
import { ButtonLink } from "@/components/site/button";
import { ContactBand } from "@/components/site/contact-band";
import { HeroStage } from "@/components/site/hero-stage";
import { LiveSizes } from "@/components/site/live-sizes";
import { site } from "@/lib/site";
import { getWork, type WorkSlug } from "@/lib/work";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  email: site.email,
  description: site.description,
  logo: `${site.url}/cryptic-logo.png`,
  knowsAbout: ["Website design", "Website development", "AI chatbots", "Business automation"],
};

const process = [
  ["Understand", "We start with your business: who your customers are, what they ask and what is getting in the way."],
  ["Design", "We agree the structure, the words and the look before the full build begins."],
  ["Build", "We develop the site or assistant and test it on real screen sizes, with real questions."],
  ["Launch", "We put it live, check that every form and link works, and show you how to use it."],
];

const reasons = [
  ["You can test our work first", "Every demo on this site opens and works. Click through one before you decide to contact us."],
  ["Your website and AI work together", "The same studio builds both, so the assistant gives the same answers as the page behind it."],
  ["We build AI products ourselves", "We are developing Zeus, an AI software engineer. That work shapes how we use AI for clients."],
  ["We say what is real", "Our demo businesses are fictional and labelled that way. You won't find invented reviews or client logos here."],
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <section className="on-dark bg-ink pt-10 pb-16 text-metal sm:pt-16 lg:pb-24">
        <div className="wrap">
          <h1 className="title-xl text-[clamp(2.6rem,5.2vw,4.75rem)]!">
            <span className="block">Websites that bring customers in.</span> <span className="block">AI that answers them.</span>
          </h1>
          <div className="mt-7 mb-10 flex flex-col gap-8 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <p className="lede max-w-xl text-ash">
              Cryptic designs and builds modern websites, chatbots and custom AI tools that help businesses move forward.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact">Start a project</ButtonLink>
              <ButtonLink href="/demos" tone="outline">Explore our work</ButtonLink>
            </div>
          </div>
          <HeroStage />
        </div>
      </section>

      <section className="band bg-metal text-ink">
        <div className="wrap">
          <p className="title-lg max-w-[24ch] text-balance">
            Your website should answer the questions customers ask before they call.
          </p>
          <p className="lede mt-8 max-w-2xl lg:ml-auto">
            What do you do? What does it cost? Can I trust you? How do I start? We design every page around those
            questions, then add an assistant for the ones that come in when you are busy or closed.
          </p>
        </div>
      </section>

      <section className="band bg-plate text-ink">
        <div className="wrap">
          <h2 className="title-lg">What we build</h2>
          <div className="mt-14 grid gap-16 lg:grid-cols-2 lg:gap-24">
            <div>
              <div className="overflow-hidden rounded-frame bg-[#d9ecea] px-8 pt-8 sm:px-12 sm:pt-12">
                <Image src="/work/home-service-desktop.jpg" alt="" width={1440} height={900} sizes="(min-width: 1024px) 38vw, 90vw" className="aspect-[16/11] h-auto w-full rounded-t-lg object-cover object-top-left" />
              </div>
              <h3 className="title-md mt-8">Websites</h3>
              <p className="mt-3 max-w-prose text-lg text-lead">
                Business sites, landing pages and redesigns that make your offer clear and give visitors an easy next
                step. Built to load quickly, work on phones and be found in search.
              </p>
              <Link href="/services#websites" className="text-link mt-5 inline-block py-1 text-lg">See website services</Link>
            </div>
            <div className="lg:mt-28">
              <div className="flex flex-col justify-end gap-3 overflow-hidden rounded-frame bg-ink p-6 text-lg leading-snug sm:p-12 lg:aspect-[16/12]">
                <span className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-metal px-5 py-3 text-ink">Do you take walk-ins?</span>
                <span className="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-[#33312f] px-5 py-3 text-white">Yes, if a chair is free. Saturdays fill up first, so book ahead for the weekend if you can.</span>
                <span className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-metal px-5 py-3 text-ink">Book a chair</span>
              </div>
              <h3 className="title-md mt-8">AI chatbots and custom tools</h3>
              <p className="mt-3 max-w-prose text-lg text-lead">
                Assistants that know your business, answer customers and collect enquiries. We also build tools that take
                repeated work off your team.
              </p>
              <Link href="/services#ai" className="text-link mt-5 inline-block py-1 text-lg">See AI services</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="band bg-plate pt-0! text-ink">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="title-lg">Demo sites you can try</h2>
            <p className="max-w-md text-lg text-lead">
              We made these to show what we can do. The businesses are fictional. The websites work.
            </p>
          </div>
          <div className="mt-14 grid gap-x-6 gap-y-14 lg:grid-cols-12">
            <Feature slug="restaurant" className="lg:col-span-12" sizes="(min-width: 1344px) 1232px, 95vw" wide />
            <Feature slug="real-estate" className="lg:col-span-7" sizes="(min-width: 1024px) 55vw, 95vw" />
            <Feature slug="barbershop" className="lg:col-span-5 lg:self-end" sizes="(min-width: 1024px) 40vw, 95vw" />
          </div>
          <ButtonLink href="/demos" tone="ink" className="mt-14">See all five demos</ButtonLink>
        </div>
      </section>

      <section className="band bg-metal text-ink">
        <div className="wrap">
          <div className="mb-10 grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 className="title-lg">One site, right on every screen</h2>
            <p className="max-w-lg text-lg text-lead lg:ml-auto">
              This is the live Vertex Auto Spa demo, not a picture of it. Change the size, scroll it and drag its before and
              after slider.
            </p>
          </div>
          <LiveSizes src="/demos/auto-detailing" title="Vertex Auto Spa demo website" />
        </div>
      </section>

      <section id="assistant" className="band bg-plate text-ink">
        <div className="wrap">
          <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 className="title-lg">Talk to one of our assistants</h2>
            <p className="max-w-lg text-lg text-lead lg:ml-auto">
              This one works for a fictional cleaning company. It answers from set facts, admits what it doesn't know and
              takes the details for a quote. A version for your business can also use an AI language model.
            </p>
          </div>
          <AssistantShowcase />
        </div>
      </section>

      <section className="on-dark band bg-ink text-metal">
        <div className="wrap">
          <h2 className="title-lg">How a project runs</h2>
          <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {process.map(([title, text], i) => (
              <li key={title}>
                <p className="font-display text-5xl font-medium text-ash">{i + 1}</p>
                <h3 className="title-md mt-5">{title}</h3>
                <p className="mt-3 text-lg text-ash">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band bg-metal text-ink">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-24">
          <h2 className="title-lg self-start lg:sticky lg:top-28">Why work with Cryptic</h2>
          <dl>
            {reasons.map(([title, text]) => (
              <div key={title} className="border-t border-ink/25 py-8">
                <dt className="title-md">{title}</dt>
                <dd className="mt-3 max-w-prose text-lg text-lead">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ContactBand />
    </>
  );
}

function Feature({ slug, className, sizes, wide }: { slug: WorkSlug; className: string; sizes: string; wide?: boolean }) {
  const w = getWork(slug);
  return (
    <article className={`group relative ${className}`}>
      <div className="overflow-hidden rounded-frame" style={{ background: w.tone.bg }}>
        <div className={wide ? "px-6 pt-6 sm:px-20 sm:pt-20" : "px-6 pt-6 sm:px-10 sm:pt-10"}>
          <Image
            src={`/work/${slug}-desktop.jpg`}
            alt={`${w.name} website homepage`}
            width={1440}
            height={900}
            sizes={sizes}
            className={`h-auto w-full rounded-t-lg object-cover object-top transition-transform duration-700 ease-settle motion-safe:group-hover:-translate-y-2 ${wide ? "aspect-[16/8]" : "aspect-[16/10]"}`}
          />
        </div>
      </div>
      <h3 className="title-md mt-5">
        <Link href={`/demos/${slug}`} prefetch={false} className="after:absolute after:inset-0">{w.name}</Link>
      </h3>
      <p className="mt-1 max-w-xl text-lg text-lead">{w.summary}</p>
    </article>
  );
}
