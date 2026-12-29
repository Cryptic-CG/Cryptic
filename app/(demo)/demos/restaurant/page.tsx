import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import Image from "next/image";
import { DemoBar, DemoOutro } from "@/components/demo/chrome";
import { DemoForm, Field } from "@/components/demo/demo-form";
import { FloatingAssistant } from "@/components/demo/floating-assistant";
import { getWork } from "@/lib/work";
import { Menu } from "./menu";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-cormorant" });
const jost = Jost({ subsets: ["latin"], variable: "--font-jost" });
const work = getWork("restaurant");

export const metadata: Metadata = {
  title: "Ember & Olive, restaurant website demo",
  description: "A demonstration restaurant website by Cryptic, with menus, opening hours and a table request form.",
  alternates: { canonical: "/demos/restaurant" },
};

const h2 = "font-(family-name:--font-cormorant) font-medium text-5xl leading-none tracking-tight sm:text-6xl";
const input = "min-h-12 w-full border border-[#1b1512]/45 bg-white px-4";
const cta = "inline-flex min-h-13 items-center justify-center bg-[#a3481f] px-8 text-lg text-white transition-colors hover:bg-[#833817]";

const dishes = [
  { img: "restaurant-leeks", name: "Charred leek, hazelnut, aged pecorino", text: "Burnt over vine wood, finished with bitter leaves and a hazelnut oil made that morning.", price: 18 },
  { img: "restaurant-scallops", name: "Hand-dived scallops, brown butter, sea herbs", text: "Served in the shell with pickled sea herbs and burnt lemon.", price: 24 },
  { img: "restaurant-duck", name: "Dry-aged duck, sour cherry, cocoa", text: "Thirty-five days in the cabinet, carved at the pass, with a cocoa and cherry jus.", price: 34 },
];

export default function Restaurant() {
  return (
    <div className={`${serif.variable} ${jost.variable} bg-[#f6f1e7] font-(family-name:--font-jost) text-lg leading-relaxed text-[#1b1512]`}>
      <DemoBar work={work} />
      <header className="absolute inset-x-0 z-10 text-[#f6f1e7]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-6 sm:px-8">
          <a href="#main" className="font-(family-name:--font-cormorant) text-3xl font-semibold whitespace-nowrap">Ember & Olive</a>
          <nav aria-label="Ember & Olive" className="hidden gap-8 md:flex">
            <a href="#room">The room</a>
            <a href="#dishes">Dishes</a>
            <a href="#menu">Menu</a>
            <a href="#visit">Visit</a>
          </nav>
          <a href="#reserve" className="border-b border-current whitespace-nowrap">Book a table</a>
        </div>
      </header>
      <main id="main">
        <section className="relative flex min-h-[min(54rem,92svh)] items-end overflow-hidden bg-[#0d0a08] text-[#f6f1e7]">
          <Image src="/photos/restaurant-plating.jpg" alt="A chef spooning sauce over a plated dish" fill preload sizes="100vw" className="object-cover object-[50%_40%]" />
          <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-black/45" />
          <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 sm:px-8 sm:pb-20">
            <h1 className="max-w-4xl font-(family-name:--font-cormorant) text-6xl leading-[0.92] font-medium tracking-tight sm:text-8xl">
              A seasonal dining room above the old market
            </h1>
            <div className="mt-7 flex flex-col gap-7">
              <p className="max-w-xl text-xl">
                Twenty-two seats, a menu written each morning, and produce from four farms within a day’s drive.
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <a href="#reserve" className={cta}>Book a table</a>
                <a href="#menu" className="border-b border-current">Read the menu</a>
              </div>
            </div>
          </div>
        </section>

        <section id="room" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:py-36">
          <Image src="/photos/restaurant-room.jpg" alt="A long wooden table with woven chairs in a dim dining room" width={1800} height={1200} sizes="(min-width: 1024px) 52vw, 100vw" className="aspect-[4/3] h-auto w-full object-cover" />
          <div className="self-center">
            <h2 className={h2}>Built for the long evening</h2>
            <p className="mt-8">
              The room is small on purpose. Twenty-two covers means the kitchen can speak to every table, and you will
              never be rushed for the next booking.
            </p>
            <p className="mt-4">
              Chef Ines Marchetti cooks everything over vine wood, seasoned with salt we bring back from the coast. The
              menu changes whenever the kitchen wants it to, which is usually every few days.
            </p>
          </div>
        </section>

        <section id="dishes" className="bg-[#1b1512] py-24 text-[#f6f1e7] lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className={h2}>This week from the pass</h2>
            <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
              {dishes.map((d) => (
                <li key={d.name}>
                  <Image src={`/photos/${d.img}.jpg`} alt="" width={900} height={1100} sizes="(min-width: 768px) 32vw, 100vw" className="aspect-[4/5] h-auto w-full object-cover" />
                  <div className="mt-5 flex items-start justify-between gap-6">
                    <h3 className="font-(family-name:--font-cormorant) text-3xl leading-tight font-medium">{d.name}</h3>
                    <p className="text-xl tabular-nums">{d.price}</p>
                  </div>
                  <p className="mt-2 text-[#cbbfb2]">{d.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="menu" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.5fr] lg:gap-24 lg:py-32">
          <div>
            <h2 className={h2}>Written each morning</h2>
            <p className="mt-6 max-w-md">
              A short preview of the current menu. Tell us about dietary requirements when you book and the kitchen will
              adjust.
            </p>
          </div>
          <Menu />
        </section>

        <section id="visit" className="grid lg:grid-cols-2">
          <Image src="/photos/restaurant-fire.jpg" alt="Flames rising from a pan on the stove" width={1800} height={1200} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full min-h-80 w-full object-cover" />
          <div className="bg-[#ebe2d2] px-5 py-20 sm:px-12 lg:px-20 lg:py-28">
            <h2 className={h2}>Find us on Lantern Row</h2>
            <p className="mt-6 max-w-lg">
              Unit 4, Lantern Row, Old Market Quarter. We are up the stairs above the old market hall. Look for the
              awning and the small brass plate by the door. Step-free access is on Marlow Lane.
            </p>
            <dl className="mt-10 max-w-lg">
              {[
                ["Tuesday to Thursday", "12:00 to 14:30, 18:00 to 22:00"],
                ["Friday and Saturday", "12:00 to 14:30, 18:00 to 23:00"],
                ["Sunday", "12:00 to 16:00"],
                ["Monday", "Closed"],
              ].map(([d, t]) => (
                <div key={d} className="flex flex-wrap justify-between gap-x-6 border-t border-[#1b1512]/20 py-3">
                  <dt>{d}</dt>
                  <dd className="tabular-nums">{t}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="reserve" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.5fr] lg:gap-24 lg:py-32">
          <div>
            <h2 className={h2}>Book a table</h2>
            <p className="mt-6 max-w-md">
              Tables open thirty days ahead. The room is small, so early evenings and Saturday lunch go first.
            </p>
          </div>
          <DemoForm action="Request this table" buttonClass={cta} done="On a live site this would go straight to the restaurant’s booking diary.">
            <Field label="Name"><input name="name" autoComplete="name" required className={input} /></Field>
            <Field label="Party size">
              <select name="party" required defaultValue="2" className={input}>
                {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n === 1 ? "1 guest" : `${n} guests`}</option>)}
              </select>
            </Field>
            <Field label="Date"><input type="date" name="date" required className={input} /></Field>
            <Field label="Time">
              <select name="time" required defaultValue="" className={input}>
                <option value="" disabled>Choose a time</option>
                {["12:30", "13:00", "13:30", "18:30", "19:00", "19:30", "20:00", "20:30"].map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Allergies, occasions or access needs (optional)" wide><input name="notes" className={input} /></Field>
          </DemoForm>
        </section>
      </main>
      <DemoOutro work={work} />
      <FloatingAssistant slug="restaurant" accent="#a3481f" accentFg="#ffffff" />
    </div>
  );
}
