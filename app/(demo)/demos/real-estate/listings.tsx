"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const homes = [
  { name: "14 Alder Row", img: "homes-alder-row", alt: "A bay-fronted brick house behind an autumn tree", area: "Westfields", type: "House", status: "New", price: 895000, beds: 4, baths: 3, size: "2,480", tenure: "Freehold", epc: "B", agent: "Imogen Alder", text: "A 1930s house rebuilt behind its original brick. The south-facing kitchen opens onto a walled garden, and a first-floor studio could work as a fifth bedroom.", points: ["Rebuilt to modern insulation standards", "Walled garden with a mature fig", "Separate studio with its own stair"] },
  { name: "3 Harbour Steps", img: "homes-harbour-steps", alt: "A bright warehouse apartment with tall windows and a leather armchair", area: "Riverside", type: "Apartment", status: "For sale", price: 1150000, beds: 3, baths: 2, size: "1,980", tenure: "Share of freehold", epc: "B", agent: "Imogen Alder", text: "The top floor of a converted warehouse, with double-height living space and a terrace facing the river.", points: ["Double-height living space", "Original cast-iron columns", "Two secure parking bays and a store"] },
  { name: "7 Marlowe Mews", img: "homes-marlowe-mews", alt: "Brick townhouses with white sash windows", area: "Old Town", type: "Townhouse", status: "For sale", price: 640000, beds: 3, baths: 2, size: "1,640", tenure: "Freehold", epc: "C", agent: "Rowan Vance", text: "A quiet house arranged over three floors, with a roof terrace looking over the rooftops toward the cathedral.", points: ["Roof terrace with cathedral views", "Refitted kitchen and bathrooms", "Residents parking permit"] },
  { name: "Willow Lane", img: "homes-willow-lane", alt: "A long converted barn with lit windows at dusk", area: "North Quarter", type: "House", status: "Under offer", price: 775000, beds: 5, baths: 3, size: "3,120", tenure: "Freehold", epc: "D", agent: "Priya Sandhu", text: "A converted threshing barn with five bedrooms, a double-height living hall and open fields along its northern edge.", points: ["Living hall with original beams", "Detached double garage and workshop", "Rough meadow at the rear"] },
  { name: "22 Wharf Walk", img: "homes-wharf-walk", alt: "A brick apartment building beside the river", area: "Riverside", type: "Apartment", status: "For sale", price: 415000, beds: 2, baths: 1, size: "890", tenure: "Leasehold, 119 years", epc: "C", agent: "Rowan Vance", text: "A two-bedroom apartment on the third floor, with a west-facing balcony and the river path directly outside.", points: ["West-facing balcony", "Lift and secure entry", "Allocated parking bay"] },
  { name: "9 Prospect Hill", img: "homes-prospect-hill", alt: "A white rendered villa with a clean modern outline", area: "Westfields", type: "House", status: "For sale", price: 1020000, beds: 4, baths: 3, size: "2,760", tenure: "Freehold", epc: "B", agent: "Priya Sandhu", text: "A white-rendered villa on the ridge with long views south over the park, three reception rooms and a separate office.", points: ["Home office with its own entrance", "Double garage with EV charger", "Landscaped front and rear gardens"] },
];

const money = (n: number) => `£${n.toLocaleString("en-GB")}`;
const select = "min-h-12 w-full border border-[#1a1c1a]/45 bg-white px-3";
const none = { area: "", type: "", beds: 0, max: 0 };

export function Listings() {
  const [filter, setFilter] = useState(none);
  const [open, setOpen] = useState(homes[0]);
  const dialog = useRef<HTMLDialogElement>(null);
  const set = (patch: Partial<typeof none>) => setFilter({ ...filter, ...patch });

  const found = homes.filter(
    (h) =>
      (!filter.area || h.area === filter.area) &&
      (!filter.type || h.type === filter.type) &&
      h.beds >= filter.beds &&
      (!filter.max || h.price <= filter.max),
  );
  const filtered = JSON.stringify(filter) !== JSON.stringify(none);

  return (
    <div>
      <div className="grid grid-cols-2 gap-4 bg-[#dfe6dc] p-5 lg:grid-cols-4 lg:p-6">
        <label className="grid gap-1.5"><span className="text-base font-medium">Area</span>
          <select className={select} value={filter.area} onChange={(e) => set({ area: e.target.value })}>
            <option value="">All areas</option>
            {["Westfields", "Old Town", "Riverside", "North Quarter"].map((a) => <option key={a}>{a}</option>)}
          </select>
        </label>
        <label className="grid gap-1.5"><span className="text-base font-medium">Property type</span>
          <select className={select} value={filter.type} onChange={(e) => set({ type: e.target.value })}>
            <option value="">Any type</option>
            {["House", "Townhouse", "Apartment"].map((a) => <option key={a}>{a}</option>)}
          </select>
        </label>
        <label className="grid gap-1.5"><span className="text-base font-medium">Bedrooms</span>
          <select className={select} value={filter.beds} onChange={(e) => set({ beds: Number(e.target.value) })}>
            <option value={0}>Any number</option>
            {[2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} or more</option>)}
          </select>
        </label>
        <label className="grid gap-1.5"><span className="text-base font-medium">Highest price</span>
          <select className={select} value={filter.max} onChange={(e) => set({ max: Number(e.target.value) })}>
            <option value={0}>Any price</option>
            {[500000, 750000, 1000000].map((n) => <option key={n} value={n}>{money(n)}</option>)}
          </select>
        </label>
      </div>
      <div className="mt-6 flex min-h-11 items-center justify-between gap-6">
        <p role="status">{found.length === 1 ? "1 home" : `${found.length} homes`}</p>
        {filtered && <button type="button" onClick={() => setFilter(none)} className="min-h-11 underline underline-offset-4">Clear filters</button>}
      </div>
      {found.length === 0 && (
        <p className="mt-6 bg-[#dfe6dc] p-8 text-xl">No homes match all of these. Try another area or a higher price.</p>
      )}
      <ul className="mt-4 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {found.map((h) => (
          <li key={h.name} className="group relative">
            <div className="relative overflow-hidden">
              <Image src={`/photos/${h.img}.jpg`} alt={h.alt} width={900} height={675} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 100vw" className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-700 ease-settle motion-safe:group-hover:scale-[1.03]" />
              {h.status !== "For sale" && <p className="absolute top-3 left-3 bg-white px-3 py-1 text-base font-medium">{h.status}</p>}
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <h3 className="font-(family-name:--font-dm-serif) text-2xl">
                <button type="button" className="text-left after:absolute after:inset-0" onClick={() => { setOpen(h); dialog.current?.showModal(); }}>
                  {h.name}<span className="sr-only">, view details</span>
                </button>
              </h3>
              <p className="font-semibold tabular-nums">{money(h.price)}</p>
            </div>
            <p className="mt-1 text-[#565c56]">{h.type} in {h.area}, {h.beds} beds, {h.baths} {h.baths === 1 ? "bath" : "baths"}</p>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-labelledby="home-name"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto max-h-[92dvh] w-[min(62rem,94vw)] overflow-y-auto bg-white p-0 text-[#1a1c1a] backdrop:bg-black/65"
      >
        <div className="grid md:grid-cols-2">
          <Image src={`/photos/${open.img}.jpg`} alt={open.alt} width={900} height={900} sizes="(min-width: 768px) 31rem, 94vw" className="aspect-[4/3] size-full object-cover md:aspect-auto" />
          <div className="p-6 sm:p-9">
            <p className="text-[#565c56]">{open.type} in {open.area}</p>
            <h3 id="home-name" className="mt-1 font-(family-name:--font-dm-serif) text-4xl">{open.name}</h3>
            <p className="mt-2 text-2xl font-semibold">{money(open.price)}</p>
            <p className="mt-5">{open.text}</p>
            <ul className="mt-4 list-disc pl-5">{open.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-black/15 pt-5">
              {[["Bedrooms", open.beds], ["Floor area", `${open.size} sq ft`], ["Tenure", open.tenure], ["Energy rating", open.epc]].map(([k, v]) => (
                <div key={k}><dt className="text-base text-[#565c56]">{k}</dt><dd className="font-medium">{v}</dd></div>
              ))}
            </dl>
            <p className="mt-5">Listed by {open.agent}</p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <a href="#contact" onClick={() => dialog.current?.close()} className="inline-flex min-h-12 items-center bg-[#20503d] px-6 font-medium text-white hover:bg-[#163a2c]">Arrange a viewing</a>
              <button type="button" onClick={() => dialog.current?.close()} className="min-h-11 underline underline-offset-4">Close</button>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
