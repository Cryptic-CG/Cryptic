export type WorkSlug = "restaurant" | "auto-detailing" | "real-estate" | "barbershop" | "home-service";

export type Work = {
  slug: WorkSlug;
  name: string;
  industry: string;
  summary: string;
  problem: string;
  includes: string[];
  /** Background taken from the demo's own palette, with a readable text colour. */
  tone: { bg: string; fg: string; accent: string; accentFg: string };
  /** A short exchange its assistant can really have; every answer is in lib/assistants.ts. */
  chat: { ask: string; answer: string };
};

export const demoStack = ["Next.js", "React", "TypeScript", "Tailwind CSS"];

export const work: Work[] = [
  {
    slug: "restaurant",
    name: "Ember & Olive",
    industry: "Restaurant",
    summary: "A small seasonal dining room with a menu, opening hours and table requests on one page.",
    problem:
      "Diners decide quickly and usually on a phone. This site puts the food, today's menu and the booking form within a few scrolls, so nobody has to open a PDF to find out what dinner costs.",
    includes: ["Lunch, dinner and cellar menus", "Table request form", "Opening hours and directions"],
    tone: { bg: "#3a1d12", fg: "#f6f1e7", accent: "#e07a4f", accentFg: "#1b1512" },
    chat: {
      ask: "Can you cater for allergies?",
      answer: "Yes. Tell us when you book and the kitchen will adjust the menu. Allergen information is available for every dish.",
    },
  },
  {
    slug: "auto-detailing",
    name: "Vertex Auto Spa",
    industry: "Auto detailing",
    summary: "A detailing studio with a before and after slider, three clear packages and a booking form.",
    problem:
      "Detailing is hard to sell with words. The site lets people see the difference for themselves, then shows what each package includes and costs before asking them to book.",
    includes: ["Before and after slider", "Package comparison", "Coverage list and booking form"],
    tone: { bg: "#101c3a", fg: "#eef2ff", accent: "#7ea2ff", accentFg: "#08090b" },
    chat: {
      ask: "How much is a paint correction?",
      answer: "Paint correction starts from £220. We measure the paint first, so you know it is safe to correct before you pay for anything.",
    },
  },
  {
    slug: "real-estate",
    name: "Alder & Rowe",
    industry: "Real estate",
    summary: "An estate agency with a working property search, full listing details and valuation requests.",
    problem:
      "Buyers leave when they cannot narrow a list. Filters for area, type, bedrooms and price update the results straight away, and sellers get their own clear route to a valuation.",
    includes: ["Property filters", "Listing detail view", "Valuation and enquiry forms"],
    tone: { bg: "#1c3f32", fg: "#f4f3ef", accent: "#a9cbac", accentFg: "#12251d" },
    chat: {
      ask: "Do you have anything under £500k?",
      answer: "Yes, 22 Wharf Walk in Riverside is £415,000. It has two bedrooms, a west-facing balcony and an allocated parking bay.",
    },
  },
  {
    slug: "barbershop",
    name: "Sable & Shears",
    industry: "Barbershop",
    summary: "A four-chair barbershop where the price list feeds straight into the booking form.",
    problem:
      "Most visitors want the price, the hours and a slot. Choosing a service fills in the booking form for them, which removes the usual step of picking everything twice.",
    includes: ["Selectable price list", "Barber roster", "Linked booking form"],
    tone: { bg: "#33260f", fg: "#f7f0e2", accent: "#d4a24c", accentFg: "#141210" },
    chat: {
      ask: "Do you take walk-ins?",
      answer: "Yes, if a chair is free. Saturdays fill up first, so book ahead for the weekend if you can.",
    },
  },
  {
    slug: "home-service",
    name: "Hollis Home Services",
    industry: "Home services",
    summary: "A cleaning and repairs company with plain-language services, an FAQ and a quote form.",
    problem:
      "People are inviting a stranger into their home, so trust comes first. The site answers the awkward questions about checks, keys and breakages before it asks for any details.",
    includes: ["Quote request form", "Coverage areas", "Answers to common questions"],
    tone: { bg: "#0b474d", fg: "#eef6f5", accent: "#8fd0cd", accentFg: "#0a2b2e" },
    chat: {
      ask: "Do I need to be home?",
      answer: "No. Most clients give us a key or a code. We lock up, photograph the rooms and message you when we have finished.",
    },
  },
];

export const getWork = (slug: WorkSlug) => work.find((w) => w.slug === slug)!;
