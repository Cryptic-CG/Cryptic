"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export function CopyEmail() {
  const [label, setLabel] = useState("Copy address");
  return (
    <button
      type="button"
      className="text-link min-h-11"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(site.email);
          setLabel("Address copied");
        } catch {
          setLabel("Select the address to copy it");
        }
      }}
    >
      <span aria-live="polite">{label}</span>
    </button>
  );
}
