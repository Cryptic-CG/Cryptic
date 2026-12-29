import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Image from "next/image";
import { DemoBar, DemoOutro } from "@/components/demo/chrome";
import { DemoForm, Field } from "@/components/demo/demo-form";
import { FloatingAssistant } from "@/components/demo/floating-assistant";
import { getWork } from "@/lib/work";
import { BeforeAfter } from "./before-after";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const work = getWork("auto-detailing");

export const metadata: Metadata = {
  title: "Vertex Auto Spa, detailing website demo",
  description: "A demonstration auto detailing website by Cryptic, with a before and after slider, packages and booking.",
  alternates: { canonical: "/demos/auto-detailing" },
};

const h2 = "text-4xl leading-none font-bold tracking-tight [font-stretch:112%] sm:text-6xl";
const cta = "inline-flex min-h-13 items-center justify-center bg-[#5b8cff] px-7 text-lg font-semibold text-[#08090b] transition-colors hover:bg-[#8aadff]";
const input = "min-h-12 w-full border border-white/40 bg-[#08090b] px-4 text-white [color-scheme:dark]";

const services = [
  ["Paint correction", "Machine polishing that removes swirls and haze without thinning the clear coat.", "from £220"],
  ["Ceramic coating", "A two-year 9H coating applied in a filtered booth. Easier to wash and harder to stain.", "from £395"],
  ["Interior deep clean", "Steam extraction, seats, trim and odour treatment.", "from £140"],
  ["Engine bay", "Degreased, steam cleaned and dressed with a matte finish.", "from £70"],
  ["Headlight restoration", "Wet-sanded, polished back to clarity and UV-protected.", "from £55"],
  ["Wheels and tyres", "Arches, lips and tyres cleaned, sealed and dressed.", "from £45"],
];

const packages = [
  { name: "Valet", time: "2 hours", price: "£95", text: "The weekly reset.", items: ["Snow foam and two-bucket wash", "Wheel faces, arches and tyre dressing", "Interior vacuum and wipe-down", "Streak-free glass inside and out"] },
  { name: "Studio", time: "Full day", price: "£285", text: "A full paint correction and protection.", items: ["Everything in Valet", "Single-stage paint correction", "Six-month sealant on all exterior surfaces", "Leather and plastics conditioned", "Engine bay cleaned and dressed"] },
  { name: "Concours", time: "2 days", price: "£640", text: "For cars that get shown.", items: ["Everything in Studio", "Three-stage paint correction", "Two-year 9H ceramic coating", "Wheels rebuilt and sealed", "Underbody steam clean"] },
];

const areas = ["Northgate", "Ashcroft", "Marlowe Park", "Stonebridge", "Fairlea", "Riverton", "Highmarsh", "Calder Vale", "Eastmoor", "Thistle Green"];

export default function AutoDetailing() {
  return (
    <div className={`${archivo.variable} bg-[#08090b] font-(family-name:--font-archivo) text-lg leading-relaxed text-white`}>
      <DemoBar work={work} />
      <header className="sticky top-0 z-20 bg-[#08090b]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
          <a href="#main" className="text-2xl font-extrabold tracking-tight [font-stretch:120%]">Vertex</a>
          <nav aria-label="Vertex Auto Spa" className="hidden gap-8 md:flex">
            <a href="#results">Results</a>
            <a href="#services">Services</a>
            <a href="#packages">Packages</a>
            <a href="#coverage">Coverage</a>
          </nav>
          <a href="#booking" className={`${cta} min-h-11! px-3.5! text-base! sm:px-5!`}>Book a detail</a>
        </div>
      </header>
      <main id="main">
        <section className="relative flex min-h-[min(50rem,84svh)] flex-col justify-between overflow-hidden">
          <Image src="/photos/detailing-studio.jpg" alt="A black car under strip lights in a dark studio" fill preload sizes="100vw" className="object-cover object-[50%_70%]" />
          <div className="absolute inset-0 bg-linear-to-b from-[#08090b]/80 via-[#08090b]/20 to-[#08090b]/90" />
          <h1 className="relative mx-auto w-full max-w-7xl px-5 pt-10 text-5xl leading-[0.95] font-bold tracking-tight [font-stretch:115%] sm:px-8 sm:text-8xl">
            Machine finish detailing
          </h1>
          <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-7 px-5 pb-12 sm:px-8">
            <p className="max-w-xl text-xl">
              Correction, coating and interior work for cars that get driven. We take one car at a time and measure the
              paint before we touch it.
            </p>
            <a href="#booking" className={`${cta} self-start`}>Book a detail</a>
          </div>
        </section>

        <section id="results" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className={`${h2} max-w-2xl`}>Drag to see what correction does</h2>
            <p className="max-w-sm text-[#b4bac8]">The before side is simulated for this demo. A real studio would show its own cars here.</p>
          </div>
          <BeforeAfter src="/photos/detailing-bonnet.jpg" alt="A detailer polishing a gloss black bonnet that mirrors the ceiling lights" />
        </section>

        <section id="services" className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:pb-32">
          <div>
            <h2 className={h2}>What we do</h2>
            <Image src="/photos/detailing-interior.jpg" alt="Clean quilted leather seats and steering wheel" width={1200} height={1500} sizes="(min-width: 1024px) 38vw, 100vw" className="mt-10 aspect-[4/3] h-auto w-full object-cover lg:aspect-[4/5]" />
          </div>
          <ul className="self-end">
            {services.map(([name, text, price]) => (
              <li key={name} className="grid gap-x-8 border-t border-white/20 py-6 sm:grid-cols-[1fr_auto]">
                <h3 className="text-2xl font-semibold">{name}</h3>
                <p className="font-semibold text-[#8aadff] sm:text-right">{price}</p>
                <p className="mt-1 max-w-md text-[#b4bac8]">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="packages" className="bg-[#eef1f7] py-24 text-[#08090b] lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className={h2}>Three ways to book</h2>
            <p className="mt-5 max-w-xl">Sample pricing for this concept. A real studio would confirm the price after a paint inspection.</p>
            <div className="mt-14 divide-y divide-[#08090b]/25 border-y border-[#08090b]/25">
              {packages.map((p) => (
                <article key={p.name} className="grid gap-6 py-10 lg:grid-cols-[1fr_1.6fr_auto] lg:gap-12">
                  <div>
                    <h3 className="text-4xl font-bold tracking-tight [font-stretch:112%]">{p.name}</h3>
                    <p className="mt-2">{p.text} {p.time}.</p>
                  </div>
                  <ul className="list-disc pl-5 sm:columns-2 sm:gap-10">
                    {p.items.map((i) => <li key={i} className="mb-1.5 break-inside-avoid">{i}</li>)}
                  </ul>
                  <div className="flex items-center justify-between gap-8 lg:flex-col lg:items-end lg:justify-start">
                    <p className="text-5xl font-bold tracking-tight tabular-nums">{p.price}</p>
                    <a href="#booking" className="min-h-11 content-center font-semibold underline underline-offset-4">Book {p.name}</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="grid md:grid-cols-2">
          <Image src="/photos/detailing-polish.jpg" alt="A detailer polishing a car panel by machine" width={1800} height={1200} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/3] h-auto w-full object-cover" />
          <Image src="/photos/detailing-wheel.jpg" alt="A black alloy wheel covered in cleaning foam" width={1800} height={1200} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/3] h-auto w-full object-cover" />
        </section>

        <section id="coverage" className="mx-auto grid max-w-7xl gap-10 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-32">
          <div>
            <h2 className={h2}>At the studio or on your drive</h2>
            <p className="mt-6 max-w-lg text-[#b4bac8]">
              Mobile visits cover roughly twenty minutes around Northgate. We need power and water, so a drive or garage
              is ideal. Two-day concours work is always done at the studio.
            </p>
          </div>
          <ul className="columns-2 gap-8 self-end text-xl sm:text-2xl">
            {areas.map((a) => <li key={a} className="mb-3">{a}</li>)}
          </ul>
        </section>

        <section id="booking" className="bg-[#101520] py-24 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <div>
              <h2 className={h2}>Book a detail</h2>
              <p className="mt-6 text-[#b4bac8]">Tell us what you have and what you want done. We will come back with a price and how long it takes.</p>
              <p className="mt-8">Unit 7, Northgate Trade Park<br />Monday to Friday, 08:00 to 18:00<br />Saturday, 09:00 to 14:00</p>
            </div>
            <DemoForm action="Request a booking" buttonClass={cta} done="On a live site this would reach the studio diary.">
              <Field label="Vehicle"><input name="vehicle" required placeholder="Make, model, year" className={input} /></Field>
              <Field label="Service">
                <select name="service" required defaultValue="" className={input}>
                  <option value="" disabled>Choose a service</option>
                  <option>Valet, £95</option><option>Studio, £285</option><option>Concours, £640</option>
                  <option>Paint correction</option><option>Interior deep clean</option>
                </select>
              </Field>
              <Field label="Preferred date"><input type="date" name="date" required className={input} /></Field>
              <Field label="Where">
                <select name="location" required defaultValue="" className={input}>
                  <option value="" disabled>Choose a place</option>
                  <option>At the studio</option><option>Mobile, you come to me</option>
                </select>
              </Field>
              <Field label="Paint condition, parking or anything else (optional)" wide><input name="notes" className={input} /></Field>
            </DemoForm>
          </div>
        </section>
      </main>
      <DemoOutro work={work} />
      <FloatingAssistant slug="auto-detailing" accent="#5b8cff" accentFg="#08090b" />
    </div>
  );
}
