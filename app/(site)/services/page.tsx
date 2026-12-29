import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/site/button";
import { ContactBand } from "@/components/site/contact-band";
import { assistants } from "@/lib/assistants";

export const metadata: Metadata = {
  title: "Website development and AI chatbot services",
  description: "Business websites, landing pages and redesigns, plus customer support chatbots, lead generation assistants and custom AI automation.",
  alternates: { canonical: "/services" },
};

const websites = [
  ["Business websites", "A complete site that explains what you do, shows why people should trust you and makes it easy to get in touch.", "For businesses that rely on being found and understood."],
  ["Landing pages", "One page with one job. It matches the advert or campaign that sent people there and asks for a single action.", "For launches, campaigns and new offers."],
  ["Website redesigns", "We look at what already works, keep it, and rebuild the parts that confuse visitors or make the business look dated.", "For sites that no longer match the quality of the work."],
  ["Responsive development", "Layouts planned for phones, tablets and computers, so nobody has to pinch, zoom or hunt for the menu.", "Included in every website we build."],
  ["Performance and SEO foundations", "Fast pages, clean structure and clear descriptions, so search engines can read the site and visitors don't wait for it.", "Included in every website we build."],
];

const ai = [
  ["Customer support chatbots", "Answers the questions your team repeats every day, at any hour, and passes on the ones that need a person."],
  ["Lead generation chatbots", "Asks a visitor what they need, collects their contact details and sends you an enquiry you can act on."],
  ["Business-specific AI assistants", "Works from your own services, policies and documents, so the answers are about your business."],
  ["Website chatbot integration", "Adds an assistant to the site you already have, styled to match it."],
  ["Custom automation solutions", "Connects the steps between your tools, such as sorting enquiries or drafting replies for someone to approve."],
];

const example = assistants["auto-detailing"];

export default function Services() {
  return (
    <>
      <section className="on-dark bg-ink pt-14 pb-20 text-metal sm:pt-24">
        <div className="wrap">
          <h1 className="title-xl max-w-[17ch]">Websites and AI assistants, built around your business</h1>
          <p className="lede mt-8 max-w-2xl text-ash">
            Choose a website, an AI assistant or both. If you aren't sure which would help most, describe the problem and we
            will suggest where to start.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#websites">Websites</ButtonLink>
            <ButtonLink href="#ai" tone="outline">AI solutions</ButtonLink>
          </div>
        </div>
      </section>

      <section id="websites" className="band bg-plate text-ink">
        <div className="wrap">
          <h2 className="title-lg max-w-[18ch]">Website development</h2>
          <p className="lede mt-6 max-w-2xl text-lead">
            People judge a business by its website before they speak to anyone. We make sure yours is clear, quick and worth
            trusting.
          </p>
          <div className="mt-14 overflow-hidden rounded-frame bg-[#1c3f32] px-6 pt-6 sm:px-20 sm:pt-20">
            <Image src="/work/real-estate-desktop.jpg" alt="The Alder & Rowe real estate demo homepage" width={1440} height={900} sizes="(min-width: 1344px) 1072px, 90vw" className="aspect-[16/8] h-auto w-full rounded-t-lg object-cover object-top" />
          </div>
          <ul className="mt-16">
            {websites.map(([name, text, who]) => (
              <li key={name} className="grid gap-x-12 gap-y-3 border-t border-ink/25 py-8 lg:grid-cols-[1.1fr_1.5fr_1fr]">
                <h3 className="title-md">{name}</h3>
                <p className="max-w-prose text-lg">{text}</p>
                <p className="text-lead">{who}</p>
              </li>
            ))}
          </ul>
          <Link href="/demos" className="text-link mt-4 inline-block py-1 text-lg">Open our website demos</Link>
        </div>
      </section>

      <section id="ai" className="on-dark band bg-ink text-metal">
        <div className="wrap grid gap-16 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
          <div className="self-start lg:sticky lg:top-28">
            <h2 className="title-lg">AI solutions</h2>
            <p className="lede mt-6 text-ash">
              Every unanswered question is a customer who might go elsewhere. An assistant gives them an answer now and gives
              you the details to follow up.
            </p>
            <div className="mt-10 flex flex-col gap-3 rounded-frame bg-[#101c3a] p-6 text-lg leading-snug sm:p-8">
              {example.topics.slice(0, 2).map((t) => (
                <div key={t.question} className="contents">
                  <p className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-[#7ea2ff] px-4 py-2.5 text-ink">{t.question}</p>
                  <p className="max-w-[90%] self-start rounded-2xl rounded-bl-md bg-white px-4 py-2.5 text-ink">{t.answer}</p>
                </div>
              ))}
              <p className="mt-3 text-base text-[#c3cff5]">Example from the Vertex Auto Spa demo</p>
            </div>
            <Link href="/#assistant" className="text-link mt-6 inline-block py-1 text-lg">Try a working assistant</Link>
          </div>
          <ul>
            {ai.map(([name, text]) => (
              <li key={name} className="border-t border-white/25 py-9">
                <h3 className="title-md">{name}</h3>
                <p className="mt-3 max-w-prose text-lg text-ash">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band bg-metal text-ink">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-24">
          <h2 className="title-lg">An assistant should know its limits</h2>
          <div className="max-w-prose space-y-5 text-lg leading-relaxed">
            <p>
              AI can sound certain when it is wrong. We design assistants to work from information you have approved, to say
              when they don't know, and to hand over to a person when a question needs one.
            </p>
            <p>
              Before launch we test with the questions your customers really ask, including the awkward ones. You decide what
              it may talk about and what it must leave to your team.
            </p>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
