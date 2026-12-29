"use client";

import { useState } from "react";
import { Assistant, type Lead } from "@/components/assistant";

const rows: [keyof Lead, string, string][] = [
  ["need", "What they need", "Asked first"],
  ["name", "Name", "Asked second"],
  ["contact", "How to reply", "Checked before it is accepted"],
];

/** A working assistant beside the enquiry it collects. */
export function AssistantShowcase() {
  const [lead, setLead] = useState<Lead>({});
  const complete = Boolean(lead.contact);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
      <Assistant slug="home-service" accent="#0e5c63" accentFg="#ffffff" onLead={setLead} className="h-[34rem] rounded-frame" />
      <div className="flex flex-col rounded-frame bg-ink p-6 text-metal sm:p-8">
        <h3 className="title-md">What the business receives</h3>
        <p className="mt-2 text-ash">Choose “Get a quote” in the chat and this fills in as you answer.</p>
        <dl className="mt-8 grow">
          {rows.map(([key, label, hint]) => (
            <div key={key} className="border-t border-white/20 py-4">
              <dt className="text-ash">{label}</dt>
              <dd className={`mt-1 text-lg [overflow-wrap:anywhere] ${lead[key] ? "text-white" : "text-ash"}`}>{lead[key] ?? hint}</dd>
            </div>
          ))}
        </dl>
        <p role="status" className="border-t border-white/20 pt-4">
          {complete ? "Complete. On a live site this would now be in the team’s inbox." : "Nothing you type here leaves this page."}
        </p>
      </div>
    </div>
  );
}
