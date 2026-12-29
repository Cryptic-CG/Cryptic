"use client";

import { type KeyboardEvent, useRef, useState } from "react";

const menus = [
  {
    name: "Lunch",
    note: "Served 12:00 to 14:30, Tuesday to Saturday.",
    items: [
      ["Soup of the day", "Whatever the garden gave us", 11],
      ["Leek, hazelnut, pecorino", "Charred over vine wood", 18],
      ["Hand-dived scallops", "Brown butter, sea herbs", 24],
      ["Hand-rolled tagliolini", "Egg yolk, aged parmesan, sage", 22],
      ["Market fish", "Grilled, brown butter, sea greens", 29],
    ],
  },
  {
    name: "Dinner",
    note: "Served from 18:00, Tuesday to Saturday.",
    items: [
      ["Bread and cultured butter", "Three-day levain", 8],
      ["Cured sea trout", "Buttermilk, dill, cured yolk", 19],
      ["Dry-aged duck", "Thirty-five days, cherry, cocoa", 34],
      ["Salt-baked celeriac", "Hazelnut, winter leaves", 26],
      ["Burnt cheesecake", "Burnt honey, sea salt", 12],
    ],
  },
  {
    name: "Cellar",
    note: "Low-intervention bottles, mostly French, by the glass.",
    items: [
      ["Skin-contact white", "Loire, 2023, bone dry", 16],
      ["Gamay, whole cluster", "Beaujolais, 2023", 17],
      ["Old-vine red", "Languedoc, 2018, long finish", 19],
      ["House vermouth", "Bitter orange, wormwood, olive", 11],
      ["Salt caramel and apple", "No alcohol, properly made", 9],
    ],
  },
] as const;

export function Menu() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const menu = menus[active];

  function onKey(e: KeyboardEvent) {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const next = (active + move + menus.length) % menus.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Menus" onKeyDown={onKey} className="flex gap-8 border-b border-[#1b1512]/20">
        {menus.map((m, i) => (
          <button
            key={m.name}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`tab-${m.name}`}
            aria-selected={i === active}
            aria-controls="menu-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className="-mb-px min-h-12 border-b-2 border-transparent text-lg text-[#6b6058] aria-selected:border-[#a3481f] aria-selected:text-[#1b1512]"
          >
            {m.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="menu-panel" aria-labelledby={`tab-${menu.name}`} className="min-h-[29rem]">
        <p className="mt-6 text-[#6b6058]">{menu.note}</p>
        <ul key={active} className="arrive mt-4">
          {menu.items.map(([dish, detail, price]) => (
            <li key={dish} className="flex items-baseline justify-between gap-6 border-b border-[#1b1512]/10 py-4">
              <div>
                <h3 className="font-(family-name:--font-cormorant) text-2xl leading-tight font-medium">{dish}</h3>
                <p className="mt-0.5 text-[#6b6058]">{detail}</p>
              </div>
              <p className="text-lg tabular-nums">{price}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
