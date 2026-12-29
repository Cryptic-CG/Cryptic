import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink, buttonClass } from "@/components/site/button";
import { ContactBand } from "@/components/site/contact-band";
import { Principles } from "@/components/site/principles";
import { WorkMark } from "@/components/site/work-mark";
import { getWork, work } from "@/lib/work";

export const metadata: Metadata = {
  title: "About our studio",
  description: "Cryptic is a small independent studio that designs and builds websites, AI assistants and custom software for businesses. See how we think and what we make.",
  alternates: { canonical: "/about" },
};

const problems = [
  {
    problem: "People visit your website, then call to ask the basics.",
    answer: "We build the site around those questions, so prices, hours and the next step are easy to find.",
    link: ["Website development", "/services#websites"],
  },
  {
    problem: "Enquiries arrive at night and wait until morning.",
    answer: "An assistant answers from information you have approved, takes the details and passes them to your team.",
    link: ["AI assistants", "/services#ai"],
  },
  {
    problem: "Your team copies the same details between tools.",
    answer: "We build software that connects the steps and leaves the decisions to a person.",
    link: ["Custom software", "#software"],
  },
];

const principles = [
  { name: "Useful comes first", text: "A feature earns its place by helping your customers or saving your team time. If it does neither, we will suggest leaving it out.", drawing: "Start with the core." },
  { name: "Details are the work", text: "Clear words, quick pages and forms that behave. Small things decide whether people trust what they are looking at.", drawing: "Get every line right." },
  { name: "Honest about what we make", text: "We label demonstrations as demonstrations and tell you what a tool can't do. That matters most with AI.", drawing: "Show what is finished and what isn't." },
  { name: "Built to last", text: "We use widely supported technology and keep the code tidy, so your site can grow without starting again.", drawing: "Leave something solid." },
];

const workflow = [
  ["An enquiry arrives", "From your website, chat or inbox"],
  ["It is sorted", "By what the person needs"],
  ["A reply is drafted", "Using your own information"],
  ["Someone approves it", "Nothing is sent without your team"],
];

const zeusFacts = [
  ["Reads the project first", "Upload a codebase and Zeus maps its structure, framework and dependencies."],
  ["Shows every change", "It proposes edits as a diff, which you review before anything is applied."],
  ["Works where you do", "Use it in the browser, as a Windows app or inside VS Code."],
];

const chat = getWork("real-estate");

export default function About() {
  return (
    <>
      <section className="on-dark overflow-hidden bg-ink text-metal">
        <div className="wrap grid items-center gap-14 pt-12 pb-20 sm:pt-16 lg:grid-cols-[1.45fr_1fr] lg:gap-16 lg:pb-28">
          <div>
            <h1 className="title-xl">We build websites and software that earn their place</h1>
            <p className="lede mt-8 max-w-xl text-ash">
              Cryptic is a small independent studio. We design and build websites, AI assistants and custom software for
              businesses, and we make a product of our own.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Start a project</ButtonLink>
              <ButtonLink href="/demos" tone="outline">Explore our work</ButtonLink>
            </div>
          </div>
          <WorkMark className="mx-auto w-full max-w-[17rem] sm:max-w-sm lg:mr-0 lg:max-w-[27rem]" />
        </div>
      </section>

      <section className="band bg-metal text-ink">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <h2 className="title-lg max-w-[14ch]">We start with the business problem</h2>
            <p className="lede max-w-xl lg:ml-auto">
              Sometimes the answer is a new website. Sometimes it is a better page, or an assistant that takes care of the
              same ten questions every day.
            </p>
          </div>
          <ul className="mt-16 lg:mt-24">
            {problems.map(({ problem, answer, link: [label, href] }) => (
              <li key={problem} className="grid gap-x-16 gap-y-5 border-t border-ink/25 py-10 lg:grid-cols-[1.5fr_1fr] lg:py-14">
                <h3 className="font-display text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.1] font-medium tracking-[-0.025em]">{problem}</h3>
                <div>
                  <p className="text-lg text-lead">{answer}</p>
                  <Link href={href} className="text-link mt-4 inline-block py-1 text-lg">{label}</Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band bg-plate text-ink">
        <div className="wrap">
          <h2 className="title-lg">What you can hire us for</h2>

          <article className="mt-14">
            <div className="relative overflow-hidden rounded-frame bg-[#0b474d] pt-8 pl-6 sm:pt-16 sm:pl-16">
              <Image src="/work/home-service-desktop.jpg" alt="The Hollis Home Services demo website on a computer" width={1440} height={900} sizes="(min-width: 1344px) 1168px, 92vw" className="aspect-[16/9] h-auto w-full rounded-tl-lg object-cover object-left-top lg:aspect-[16/7.5]" />
              <Image src="/work/home-service-phone.jpg" alt="The same website on a phone" width={390} height={780} sizes="(min-width: 1344px) 230px, 22vw" className="absolute right-[6%] -bottom-[8%] h-auto w-[21%] max-w-60 rounded-[clamp(0.6rem,1.6vw,1.6rem)] border-[clamp(3px,0.45vw,6px)] border-ink" />
            </div>
            <div className="mt-8 grid gap-x-16 gap-y-4 lg:grid-cols-2">
              <h3 className="title-md">Website development</h3>
              <div>
                <p className="max-w-prose text-lg text-lead">
                  Business sites, landing pages and redesigns. We plan the structure, write clear pages and build them to
                  load quickly on any screen.
                </p>
                <Link href="/services#websites" className="text-link mt-4 inline-block py-1 text-lg">See website services</Link>
              </div>
            </div>
          </article>

          <div className="mt-20 grid gap-x-6 gap-y-20 lg:mt-28 lg:grid-cols-12">
            <article className="lg:col-span-7">
              <div className="flex flex-col justify-center gap-3 rounded-frame p-6 text-lg leading-snug sm:p-14 lg:h-[29rem]" style={{ background: chat.tone.bg }}>
                <p className="max-w-[85%] self-end rounded-2xl rounded-br-md px-5 py-3" style={{ background: chat.tone.accent, color: chat.tone.accentFg }}>{chat.chat.ask}</p>
                <p className="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-white px-5 py-3">{chat.chat.answer}</p>
                <p className="mt-4 text-base" style={{ color: chat.tone.fg }}>From the {chat.name} demo assistant</p>
              </div>
              <h3 className="title-md mt-8">AI assistants</h3>
              <p className="mt-3 max-w-prose text-lg text-lead">
                Assistants that know your business, answer customers at any hour and collect enquiries your team can act on.
              </p>
              <Link href="/#assistant" className="text-link mt-4 inline-block py-1 text-lg">Try a working assistant</Link>
            </article>

            <article id="software" className="lg:col-span-5">
              <div className="flex flex-col justify-center rounded-frame bg-ink p-6 text-metal sm:p-10 lg:h-[29rem]">
                <p className="text-base text-ash">An example workflow</p>
                <ol className="mt-5">
                  {workflow.map(([step, note], i) => (
                    <li key={step} className="relative pb-6 pl-9 last:pb-0">
                      {i < workflow.length - 1 && <span aria-hidden="true" className="absolute top-3 -bottom-3 left-[5px] w-px bg-white/30" />}
                      <span aria-hidden="true" className={`absolute top-2 left-0 size-[11px] rounded-full ${i === workflow.length - 1 ? "bg-metal" : "border border-ash bg-ink"}`} />
                      <p className="text-lg leading-snug font-medium">{step}</p>
                      <p className="text-ash">{note}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <h3 className="title-md mt-8">Custom software</h3>
              <p className="mt-3 max-w-prose text-lg text-lead">
                Tools built around the way you already work, to take repeated steps off your team.
              </p>
              <Link href="/services#ai" className="text-link mt-4 inline-block py-1 text-lg">See AI and automation services</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="on-dark band bg-ink text-metal">
        <div className="wrap">
          <div className="mb-16 grid gap-8 lg:mb-10 lg:grid-cols-2 lg:items-end">
            <h2 className="title-lg max-w-[14ch]">How we think about the work</h2>
            <p className="lede max-w-xl text-ash lg:ml-auto">
              We work on things we find interesting and genuinely useful. That means shipping real tools and taking the time
              to get the details right, rather than chasing every trend.
            </p>
          </div>
          <Principles items={principles} />
        </div>
      </section>

      <section className="bg-plate text-ink">
        <div className="wrap grid gap-8 pt-[clamp(4.5rem,10vw,9rem)] pb-14 lg:grid-cols-2 lg:items-end">
          <h2 className="title-lg max-w-[19ch]">Five demo sites, each built to be used</h2>
          <div className="max-w-xl lg:ml-auto">
            <p className="lede text-lead">
              The businesses are fictional. The menus, filters, forms and assistants work, so you can judge us by using them.
            </p>
            <Link href="/demos" className="text-link mt-4 inline-block py-1 text-lg">Read about each demo</Link>
          </div>
        </div>
        <ul className="flex snap-x snap-mandatory overflow-x-auto lg:grid lg:grid-cols-5 lg:overflow-visible">
          {work.map((w) => (
            <li key={w.slug} className="group relative flex w-[68vw] max-w-80 shrink-0 snap-start flex-col overflow-hidden px-6 pt-8 lg:w-auto lg:max-w-none lg:px-[12%]" style={{ background: w.tone.bg, color: w.tone.fg }}>
              <h3 className="title-md text-[clamp(1.35rem,1.7vw,1.75rem)]!">
                <Link href={`/demos/${w.slug}`} prefetch={false} className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-4">{w.name}</Link>
              </h3>
              <p className="mt-1 opacity-85">{w.industry}</p>
              <div className="mt-auto h-96 pt-10 lg:h-[clamp(20rem,31vw,30rem)]">
                <Image
                  src={`/work/${w.slug}-phone.jpg`}
                  alt={`${w.name} website on a phone`}
                  width={390}
                  height={780}
                  sizes="(min-width: 1024px) 16vw, 60vw"
                  className="h-auto w-full rounded-t-[1.25rem] transition-transform duration-700 ease-settle motion-safe:group-hover:-translate-y-4"
                />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="on-dark band bg-[#1b0f63] text-white">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <h2 className="title-lg max-w-[15ch]">Zeus AI, our own software engineer</h2>
            <p className="lede max-w-xl text-[#d6d0f5] lg:ml-auto">
              Zeus is Cryptic&apos;s first product. Building it teaches us where AI is dependable, where it isn&apos;t, and how
              to make it useful in real work.
            </p>
          </div>
          <div className="mt-14 grid items-start gap-12 lg:mt-20 lg:grid-cols-[1.45fr_1fr] lg:gap-20">
            <figure>
              <div className="overflow-hidden rounded-frame border border-white/20">
                <Image src="/zeus/workspace.png" alt="The Zeus workspace with a Next.js project open, showing its dependencies, folder structure and a box to describe a change" width={796} height={700} sizes="(min-width: 1024px) 55vw, (min-width: 640px) 92vw, 160vw" className="h-auto w-[175%] max-w-none sm:w-full" />
              </div>
              <figcaption className="mt-4 text-[#d6d0f5]">The Zeus workspace with a project open</figcaption>
            </figure>
            <div>
              <dl>
                {zeusFacts.map(([name, text]) => (
                  <div key={name} className="border-t border-white/30 py-7">
                    <dt className="title-md">{name}</dt>
                    <dd className="mt-2 text-lg text-[#d6d0f5]">{text}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a href="https://zeusai.website" className={buttonClass("metal")}>Visit the Zeus website</a>
                <Link href="/projects/zeus" className="text-link py-1 text-lg">Read about Zeus</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactBand title="What should we build for you?" text="Tell us what is slowing your business down. You don't need a brief or any technical detail to start." />
    </>
  );
}
