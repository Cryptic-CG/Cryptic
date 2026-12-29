"use client";

import { type ReactNode, createContext, useContext, useState } from "react";
import { DemoForm, Field } from "@/components/demo/demo-form";

const services = [
  { name: "Cut and finish", text: "Consultation, wash, cut and finish. The everyday appointment.", time: 45, price: 38 },
  { name: "Skin fade", text: "Taken to nothing with a razor. Includes a neck clean-up.", time: 45, price: 34 },
  { name: "Cut and beard", text: "The full appointment. Popular before the weekend.", time: 70, price: 58 },
  { name: "Beard sculpt", text: "Line-up, shape and a conditioning finish.", time: 30, price: 26 },
  { name: "Hot towel shave", text: "Two passes, hot towels, balm and a straight razor.", time: 40, price: 42 },
  { name: "Grey blending", text: "Soft, low-contrast blending that grows out cleanly.", time: 50, price: 48 },
  { name: "Junior cut", text: "Under twelves. Chair time kept short and calm.", time: 30, price: 24 },
];

const Choice = createContext<{ service: string; choose: (name: string) => void }>({ service: "", choose: () => {} });

/** Shares the chosen service between the price list and the booking form. */
export function ChoiceProvider({ children }: { children: ReactNode }) {
  const [service, choose] = useState(services[0].name);
  return <Choice value={{ service, choose }}>{children}</Choice>;
}

export function PriceList() {
  const { service, choose } = useContext(Choice);
  const picked = services.find((s) => s.name === service)!;
  return (
    <div>
      <fieldset>
        <legend className="sr-only">Choose a service</legend>
        {services.map((s) => (
          <label
            key={s.name}
            className="group grid cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-x-5 border-t border-white/20 px-2 py-5 transition-colors hover:bg-white/5 has-checked:bg-[#d4a24c] has-checked:text-[#141210] has-focus-visible:outline-2 has-focus-visible:outline-white sm:px-5"
          >
            <input type="radio" name="price-list" value={s.name} checked={s.name === service} onChange={() => choose(s.name)} className="size-5 accent-[#141210] outline-none" />
            <span>
              <span className="block text-2xl font-semibold">{s.name}</span>
              <span className="block text-[#cfc6b8] group-has-checked:text-[#141210]">{s.text} {s.time} minutes.</span>
            </span>
            <span className="text-3xl font-semibold tabular-nums">£{s.price}</span>
          </label>
        ))}
      </fieldset>
      <a href="#booking" className="mt-8 inline-flex min-h-13 items-center bg-white px-7 text-lg font-semibold text-[#141210] hover:bg-[#f0e4cc]">
        Book {picked.name.toLowerCase()}, £{picked.price}
      </a>
    </div>
  );
}

const input = "min-h-12 w-full border border-[#141210]/60 bg-white px-4 text-[#141210]";

export function BookingForm() {
  const { service, choose } = useContext(Choice);
  return (
    <DemoForm
      action="Request appointment"
      done="On a live site this would go straight into the shop’s diary."
      buttonClass="min-h-13 bg-[#141210] px-8 text-lg font-semibold text-white hover:bg-[#3a332c]"
    >
      <Field label="Name"><input name="name" autoComplete="name" required className={input} /></Field>
      <Field label="Service">
        <select name="service" value={service} onChange={(e) => choose(e.target.value)} className={input}>
          {services.map((s) => <option key={s.name} value={s.name}>{s.name}, £{s.price}</option>)}
        </select>
      </Field>
      <Field label="Preferred day"><input type="date" name="date" required className={input} /></Field>
      <Field label="Barber">
        <select name="barber" className={input}>
          {["No preference", "Ronan Vale", "Micah Bell", "Theo March", "Ellis Pryce"].map((b) => <option key={b}>{b}</option>)}
        </select>
      </Field>
    </DemoForm>
  );
}
