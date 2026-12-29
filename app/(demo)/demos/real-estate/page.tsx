import type { Metadata } from "next";
import { DM_Serif_Display, Manrope } from "next/font/google";
import Image from "next/image";
import { DemoBar, DemoOutro } from "@/components/demo/chrome";
import { DemoForm, Field } from "@/components/demo/demo-form";
import { FloatingAssistant } from "@/components/demo/floating-assistant";
import { getWork } from "@/lib/work";
import { Listings } from "./listings";

const serif = DM_Serif_Display({ subsets: ["latin"], weight: "400", variable: "--font-dm-serif" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const work = getWork("real-estate");

export const metadata: Metadata = {
  title: "Alder & Rowe, real estate website demo",
  description: "A demonstration estate agency website by Cryptic, with working property filters and listing details.",
  alternates: { canonical: "/demos/real-estate" },
};

const h2 = "font-(family-name:--font-dm-serif) text-4xl leading-[1.05] sm:text-6xl";
const input = "min-h-12 w-full border border-[#1a1c1a]/45 bg-white px-4";
const cta = "inline-flex min-h-13 items-center justify-center bg-[#20503d] px-7 text-lg font-medium text-white transition-colors hover:bg-[#163a2c]";

const steps = [
  ["Tell us how you want to live", "A short conversation about budget, commute, schools and what a normal Tuesday evening looks like."],
  ["We shortlist before you browse", "Most of our buyers see four or five homes rather than forty, and each one has been checked for problems."],
  ["We negotiate for you", "Chain length, survey flags and seller motivation are handled by the person who showed you the house."],
];

export default function RealEstate() {
  return (
    <div className={`${serif.variable} ${manrope.variable} bg-[#f7f7f4] font-(family-name:--font-manrope) text-lg leading-relaxed text-[#1a1c1a]`}>
      <DemoBar work={work} />
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-5 sm:px-8">
        <a href="#main" className="font-(family-name:--font-dm-serif) text-xl whitespace-nowrap sm:text-3xl">Alder & Rowe</a>
        <nav aria-label="Alder & Rowe" className="hidden gap-8 md:flex">
          <a href="#homes">Homes</a>
          <a href="#buying">Buying</a>
          <a href="#selling">Selling</a>
          <a href="#team">Team</a>
        </nav>
        <a href="#selling" className={`${cta} min-h-11! px-3.5! text-base! sm:px-5! whitespace-nowrap`}>Get a valuation</a>
      </header>
      <main id="main">
        <section className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 sm:pt-14">
          <div className="grid items-end gap-8 lg:grid-cols-[1.7fr_1fr]">
            <h1 className="font-(family-name:--font-dm-serif) text-6xl leading-[0.98] sm:text-8xl">Homes worth staying in</h1>
            <div>
              <p>We are a small agency working across four neighbourhoods. We would rather show you four good homes than forty listings.</p>
              <a href="#homes" className={`${cta} mt-6`}>See available homes</a>
            </div>
          </div>
          <Image src="/photos/homes-prospect-hill.jpg" alt="A white villa against a clear sky" width={1800} height={1000} preload sizes="(min-width: 1280px) 1216px, 100vw" className="mt-12 aspect-[4/3] h-auto w-full object-cover object-[50%_60%] sm:aspect-[21/9]" />
        </section>

        <section id="homes" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className={h2}>Available homes</h2>
            <p className="max-w-sm text-[#565c56]">Demonstration listings. None of these properties is actually for sale.</p>
          </div>
          <Listings />
        </section>

        <section id="buying" className="bg-[#dfe6dc] py-24 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
            <h2 className={h2}>Buying without the forty viewings</h2>
            <ol>
              {steps.map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[3rem_1fr] border-t border-[#1a1c1a]/25 py-7">
                  <span className="font-(family-name:--font-dm-serif) text-2xl text-[#20503d]">{i + 1}</span>
                  <div><h3 className="text-xl font-semibold">{t}</h3><p className="mt-2 max-w-lg">{d}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="selling" className="grid bg-[#17201b] text-[#f4f3ef] lg:grid-cols-2">
          <Image src="/photos/homes-harbour-steps.jpg" alt="Sunlight through tall windows in a converted warehouse" width={1800} height={1200} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full max-h-[34rem] w-full object-cover lg:max-h-none" />
          <div className="px-5 py-20 sm:px-12 lg:px-16 lg:py-28">
            <h2 className={h2}>Thinking of selling?</h2>
            <p className="mt-6 max-w-lg text-[#c5cdc5]">Valuations are free. You get the number, the evidence behind it, and an honest view of how long a sale might take.</p>
            <DemoForm className="mt-10" action="Request a valuation" buttonClass="min-h-13 bg-[#a9cbac] px-7 text-lg font-medium text-[#12251d] hover:bg-[#c6dfc8]" done="On a live site the office would now have your request.">
              <Field label="Name"><input name="name" autoComplete="name" required className={`${input} text-[#1a1c1a]`} /></Field>
              <Field label="Email"><input type="email" name="email" autoComplete="email" required className={`${input} text-[#1a1c1a]`} /></Field>
              <Field label="Property address" wide><input name="address" required className={`${input} text-[#1a1c1a]`} /></Field>
            </DemoForm>
          </div>
        </section>

        <section id="team" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <h2 className={`${h2} max-w-3xl`}>Three people, one office</h2>
          <ul className="mt-12">
            {[
              ["Imogen Alder", "Founding partner", "Twenty years in the city, ten of them running her own practice before joining the firm.", "Westfields and Riverside"],
              ["Rowan Vance", "Senior negotiator", "Specialises in period conversions and apartments with complicated service charges.", "Old Town and Riverside"],
              ["Priya Sandhu", "Associate", "Joined from surveying, which shows in the way she reads a floor plan.", "North Quarter and Westfields"],
            ].map(([n, r, t, a]) => (
              <li key={n} className="grid gap-x-10 gap-y-2 border-t border-[#1a1c1a]/25 py-8 md:grid-cols-[1.1fr_1.5fr_1fr]">
                <div><h3 className="font-(family-name:--font-dm-serif) text-3xl">{n}</h3><p className="text-[#565c56]">{r}</p></div>
                <p>{t}</p>
                <p className="md:text-right">{a}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-24 lg:pb-32">
          <div>
            <h2 className={h2}>Come and see us</h2>
            <p className="mt-6">18 Hallam Street, Old Town<br />Monday to Friday, 09:00 to 17:30<br />Saturday, 10:00 to 14:00</p>
          </div>
          <DemoForm action="Send enquiry" buttonClass={cta} done="On a live site someone from the office would reply.">
            <Field label="Name"><input name="name" autoComplete="name" required className={input} /></Field>
            <Field label="Email"><input type="email" name="email" autoComplete="email" required className={input} /></Field>
            <Field label="How can we help?" wide><textarea name="message" rows={4} required className={`${input} py-3`} /></Field>
          </DemoForm>
        </section>
      </main>
      <DemoOutro work={work} />
      <FloatingAssistant slug="real-estate" accent="#20503d" accentFg="#ffffff" />
    </div>
  );
}
