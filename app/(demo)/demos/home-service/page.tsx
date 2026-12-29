import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import { DemoBar, DemoOutro } from "@/components/demo/chrome";
import { DemoForm, Field } from "@/components/demo/demo-form";
import { FloatingAssistant } from "@/components/demo/floating-assistant";
import { getWork } from "@/lib/work";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const work = getWork("home-service");

export const metadata: Metadata = {
  title: "Hollis Home Services, home services website demo",
  description: "A demonstration home services website by Cryptic, with clear services, an FAQ and a quote form.",
  alternates: { canonical: "/demos/home-service" },
};

const h2 = "text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl";
const cta = "inline-flex min-h-13 items-center justify-center rounded-xl bg-[#0e5c63] px-7 text-lg font-semibold text-white transition-colors hover:bg-[#0a444a]";
const input = "min-h-12 w-full rounded-lg border border-[#12232b]/45 bg-white px-4";

const services = [
  ["Regular cleaning", "A weekly or fortnightly visit from the same person, using the same checklist every time."],
  ["Deep cleaning", "A one-off reset that includes skirting, grout and the inside of the oven and fridge."],
  ["End of tenancy", "Cleaning to a written checklist for your letting agent, photographed before we leave."],
  ["Handyman visits", "Shelves, curtain rails, flat-pack, dripping taps and doors that stick."],
  ["Garden and exterior", "Path washing, gutter clearing and seasonal tidy-ups."],
];

const areas = [["Ashenden", "Same-day slots"], ["Barrowfield", "Mon to Fri"], ["Crayford", "Mon to Sat"], ["Eastmoor", "Mon to Fri"], ["Fernleigh", "Mon to Sat"], ["Hartlow", "Emergency slots"], ["Kilnbrook", "Mon to Fri"], ["Marbury End", "Mon to Sat"], ["Northcott", "Same-day slots"], ["Osterley Vale", "Mon to Fri"]];

const faq = [
  ["Do I need to be home?", "No. Most clients give us a key or a code. We lock up, photograph the rooms and message you when we have finished."],
  ["Are the team checked?", "Everyone who works for us is interviewed in person, referenced, and holds a current background check. You will know who is coming to your door."],
  ["Do you bring your own equipment?", "Yes. Products, cloths, mops and vacuum come with us. If you would rather we used yours, that is fine."],
  ["How much notice do you need?", "Same-week slots are often available, and we keep two emergency slots a week for people who need us tomorrow."],
  ["What if something gets broken?", "We are insured and we tell you immediately. Anything we cause, we put right at no cost to you."],
];

export default function HomeService() {
  return (
    <div className={`${jakarta.variable} bg-white font-(family-name:--font-jakarta) text-lg leading-relaxed text-[#12232b]`}>
      <DemoBar work={work} />
      <header className="sticky top-0 z-20 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
          <a href="#main" className="text-2xl font-extrabold tracking-tight text-[#0e5c63]">Hollis</a>
          <nav aria-label="Hollis Home Services" className="hidden gap-8 font-medium md:flex">
            <a href="#services">Services</a>
            <a href="#how">How it works</a>
            <a href="#areas">Areas</a>
            <a href="#faq">Questions</a>
          </nav>
          <a href="#quote" className={`${cta} min-h-11! px-3.5! text-base! sm:px-5!`}>Get a quote</a>
        </div>
      </header>
      <main id="main">
        <section className="mx-auto max-w-7xl px-5 pt-6 sm:px-8">
          <div className="grid overflow-hidden rounded-3xl bg-[#d9ecea] lg:grid-cols-2">
            <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:py-24">
              <h1 className="text-5xl leading-[1.02] font-extrabold tracking-tight sm:text-7xl">A clean home without the runaround</h1>
              <p className="mt-6 max-w-md text-xl">Regular cleaning and small repairs, with the same person at your door and a fixed price in writing.</p>
              <a href="#quote" className={`${cta} mt-9 self-start`}>Get a free quote</a>
            </div>
            <Image src="/photos/home-kitchen.jpg" alt="A bright, tidy kitchen with wooden stools at the counter" width={1800} height={1500} preload sizes="(min-width: 1024px) 50vw, 100vw" className="h-full min-h-72 w-full object-cover" />
          </div>
          <ul className="grid gap-x-10 gap-y-2 py-8 font-semibold sm:grid-cols-3">
            {["Background-checked team", "Insured on every visit", "Price agreed before we start"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <svg viewBox="0 0 24 24" className="size-6 shrink-0 text-[#0e5c63]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                {t}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:py-28">
          <div>
            <h2 className={h2}>Cleaning, and the small jobs that pile up</h2>
            <Image src="/photos/home-washing.jpg" alt="Someone in gloves washing a pan at the sink" width={1200} height={1000} sizes="(min-width: 1024px) 42vw, 100vw" className="mt-10 aspect-[5/4] h-auto w-full rounded-3xl object-cover" />
          </div>
          <ul className="self-end">
            {services.map(([t, d]) => (
              <li key={t} className="border-t border-[#12232b]/20 py-6"><h3 className="text-2xl font-bold tracking-tight">{t}</h3><p className="mt-1.5 max-w-lg">{d}</p></li>
            ))}
          </ul>
        </section>

        <section id="how" className="bg-[#0e5c63] py-20 text-white lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className={h2}>Four steps, no surprises</h2>
            <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {[["Tell us about the home", "Size, rooms, pets and anything awkward."], ["Get a fixed price", "Confirmed in writing before any work starts."], ["We clean, you check", "Anything we missed, we do before we leave."], ["Set the rhythm", "Weekly, fortnightly or one-off. Pause any time."]].map(([t, d], i) => (
                <li key={t}><p className="text-5xl font-extrabold text-[#8fd0cd]">{i + 1}</p><h3 className="mt-4 text-xl font-bold">{t}</h3><p className="mt-1">{d}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section id="areas" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
          <Image src="/photos/home-living.jpg" alt="A sunny living room with plants and pale armchairs" width={1500} height={1200} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[5/4] h-full w-full rounded-3xl object-cover" />
          <div>
            <h2 className={h2}>Ten areas around the city</h2>
            <p className="mt-5 max-w-lg">We keep a tight radius so we arrive on time. Travel is included in the price.</p>
            <dl className="mt-8 grid gap-x-10 sm:grid-cols-2">
              {areas.map(([a, t]) => (
                <div key={a} className="flex justify-between gap-4 border-t border-[#12232b]/20 py-3"><dt className="font-semibold">{a}</dt><dd className="text-base text-[#4c5b62]">{t}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section id="faq" className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 sm:px-8 lg:grid-cols-[1fr_1.5fr] lg:gap-20 lg:pb-28">
          <h2 className={h2}>The things people ask first</h2>
          <div>
            {faq.map(([q, a], i) => (
              <details key={q} open={i === 0} className="group border-t border-[#12232b]/20">
                <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 text-xl font-bold [&::-webkit-details-marker]:hidden">
                  {q}
                  <svg viewBox="0 0 24 24" className="size-6 shrink-0 transition-transform group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                </summary>
                <p className="max-w-2xl pb-6">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="quote" className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-28">
          <div className="grid overflow-hidden rounded-3xl bg-[#d9ecea] lg:grid-cols-[1fr_1.5fr]">
            <Image src="/photos/home-repair.jpg" alt="Hands drilling into a wooden frame" width={1200} height={1500} sizes="(min-width: 1024px) 38vw, 100vw" className="aspect-[16/9] h-full w-full object-cover lg:aspect-auto" />
            <div className="px-6 py-14 sm:px-12 lg:py-20">
              <h2 className={h2}>Get a price in writing</h2>
              <p className="mt-4 mb-9 max-w-lg">Standard cleaning is estimated from £14 per hour. We confirm the final price before any work starts.</p>
              <DemoForm action="Send quote request" buttonClass={cta} done="On a live site this would come back with a real price.">
                <Field label="Name"><input name="name" autoComplete="name" required className={input} /></Field>
                <Field label="Email"><input type="email" name="email" autoComplete="email" required className={input} /></Field>
                <Field label="Postcode or area"><input name="postcode" autoComplete="postal-code" required className={input} /></Field>
                <Field label="How often?">
                  <select name="frequency" className={input}>{["One-off clean", "Weekly", "Fortnightly", "Monthly", "End of tenancy"].map((o) => <option key={o}>{o}</option>)}</select>
                </Field>
                <Field label="What do you need? (optional)" wide><textarea name="message" rows={3} className={`${input} py-3`} /></Field>
              </DemoForm>
            </div>
          </div>
        </section>
      </main>
      <DemoOutro work={work} />
      <FloatingAssistant slug="home-service" accent="#0e5c63" accentFg="#ffffff" />
    </div>
  );
}
