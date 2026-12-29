import type { Metadata } from "next";
import { Anton, Barlow } from "next/font/google";
import Image from "next/image";
import { DemoBar, DemoOutro } from "@/components/demo/chrome";
import { FloatingAssistant } from "@/components/demo/floating-assistant";
import { getWork } from "@/lib/work";
import { BookingForm, ChoiceProvider, PriceList } from "./booking";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });
const barlow = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-barlow" });
const work = getWork("barbershop");

export const metadata: Metadata = {
  title: "Sable & Shears, barbershop website demo",
  description: "A demonstration barbershop website by Cryptic, where the price list feeds straight into the booking form.",
  alternates: { canonical: "/demos/barbershop" },
};

const h2 = "font-(family-name:--font-anton) text-5xl leading-[1.05] sm:text-7xl";

const barbers = [
  ["Ronan Vale", "Founder", "Twenty-two years behind the chair. Cuts short, talks less, remembers how you take it."],
  ["Micah Bell", "Senior barber", "Skin fades and hard partings. Will talk you out of anything that will not grow out."],
  ["Theo March", "Beard specialist", "Beard design, straight-razor work and hot towel shaves."],
  ["Ellis Pryce", "Barber", "Junior cuts without the fuss. Also the best fade in the building, quietly."],
];

export default function Barbershop() {
  return (
    <div className={`${anton.variable} ${barlow.variable} bg-[#141210] font-(family-name:--font-barlow) text-lg leading-relaxed text-white`}>
      <DemoBar work={work} />
      <header className="sticky top-0 z-20 bg-[#141210]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <a href="#main" className="font-(family-name:--font-anton) text-2xl whitespace-nowrap">Sable & Shears</a>
          <nav aria-label="Sable & Shears" className="hidden gap-8 font-medium md:flex">
            <a href="#services">Prices</a>
            <a href="#barbers">Barbers</a>
            <a href="#visit">Hours</a>
          </nav>
          <a href="#booking" className="inline-flex min-h-11 items-center bg-[#d4a24c] px-3.5 font-semibold sm:px-5 whitespace-nowrap text-[#141210] hover:bg-[#e6bd74]">Book a chair</a>
        </div>
      </header>
      <ChoiceProvider>
        <main id="main">
          <section className="relative flex min-h-[min(50rem,84svh)] items-end overflow-hidden">
            <Image src="/photos/barber-chair.jpg" alt="A red leather barber chair in a dark, picture-lined room" fill preload sizes="100vw" className="object-cover object-[62%_50%]" />
            <div className="absolute inset-0 bg-linear-to-t from-[#141210] via-[#141210]/30 to-transparent" />
            <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 sm:px-8">
              <h1 className="font-(family-name:--font-anton) text-7xl leading-[0.98] sm:text-[9rem]">Sharp work.<br />Straight talk.</h1>
              <p className="mt-7 max-w-xl text-xl">
                Four chairs on Fenwick Row, and barbers who will tell you when a cut will not suit you. Appointments or
                walk-ins, six days a week.
              </p>
            </div>
          </section>

          <section id="services" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:py-32">
            <div className="self-start lg:sticky lg:top-28">
              <h2 className={h2}>Services and prices</h2>
              <p className="mt-6 max-w-sm text-[#cfc6b8]">Fixed prices and no card surcharge. Pick a service and we will carry it into your booking.</p>
            </div>
            <PriceList />
          </section>

          <section className="grid gap-2 sm:grid-cols-2 lg:grid-cols-[1fr_1.35fr_1fr]">
            <Image src="/photos/barber-fade.jpg" alt="A barber cutting with comb and scissors" width={1200} height={1500} sizes="(min-width: 640px) 33vw, 100vw" className="aspect-[4/5] size-full object-cover" />
            <Image src="/photos/barber-room.jpg" alt="Leather chairs under warm bulbs in the barbershop" width={1800} height={1500} sizes="(min-width: 1024px) 40vw, 100vw" className="size-full object-cover max-lg:order-last max-lg:aspect-[16/9] sm:max-lg:col-span-2" />
            <Image src="/photos/barber-shave.jpg" alt="A beard being prepared for a shave" width={1200} height={1500} sizes="(min-width: 640px) 33vw, 100vw" className="aspect-[4/5] size-full object-cover" />
          </section>

          <section id="barbers" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
            <h2 className={h2}>Who is cutting</h2>
            <ul className="mt-12 grid gap-x-16 md:grid-cols-2">
              {barbers.map(([name, role, text]) => (
                <li key={name} className="border-t border-white/20 py-8">
                  <h3 className="font-(family-name:--font-anton) text-4xl">{name}</h3>
                  <p className="mt-1 font-medium text-[#d4a24c]">{role}</p>
                  <p className="mt-3 max-w-md text-[#cfc6b8]">{text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="booking" className="bg-[#d4a24c] py-24 text-[#141210] lg:py-32">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
              <div>
                <h2 className={h2}>Take a chair</h2>
                <p className="mt-6 max-w-sm">Saturdays go first, and Thursday and Friday evenings are busy. Walk-ins are welcome if a chair is free.</p>
              </div>
              <BookingForm />
            </div>
          </section>

          <section id="visit" className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-32">
            <div>
              <h2 className={h2}>41 Fenwick Row</h2>
              <p className="mt-6 max-w-lg text-[#cfc6b8]">
                Chapel Gate, on the corner with the old ironmonger. The door is the dark green one, between the tailor
                and the record shop. Step-free entrance through the side door.
              </p>
            </div>
            <dl className="self-end text-xl">
              {[["Tuesday to Friday", "09:00 to 19:00"], ["Saturday", "08:00 to 18:00"], ["Sunday", "10:00 to 16:00"], ["Monday", "Closed"]].map(([d, t]) => (
                <div key={d} className="flex justify-between gap-6 border-t border-white/20 py-4">
                  <dt>{d}</dt><dd className="tabular-nums">{t}</dd>
                </div>
              ))}
            </dl>
          </section>
        </main>
      </ChoiceProvider>
      <DemoOutro work={work} />
      <FloatingAssistant slug="barbershop" accent="#d4a24c" accentFg="#141210" />
    </div>
  );
}
