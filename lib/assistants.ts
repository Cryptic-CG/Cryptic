import type { WorkSlug } from "./work";

/**
 * The demo assistants answer from the facts below and nothing else. They run
 * in the visitor's browser: no language model, no network, nothing stored.
 */
export type Topic = { question: string; words: string[]; answer: string };

export type AssistantProfile = {
  business: string;
  greeting: string;
  topics: Topic[];
  /** Words that start the enquiry flow, and what the business calls it. */
  lead: { label: string; words: string[]; ask: string };
};

export const assistants: Record<WorkSlug, AssistantProfile> = {
  restaurant: {
    business: "Ember & Olive",
    greeting: "Hello. I can help with the menu, opening hours, allergies or a table.",
    lead: { label: "Request a table", words: ["book", "table", "reserve", "reservation"], ask: "Which day and time, and how many people?" },
    topics: [
      { question: "Can you cater for allergies?", words: ["allergy", "allergies", "allergic", "allergen", "vegan", "vegetarian", "gluten", "dietary"], answer: "Yes. Tell us when you book and the kitchen will adjust the menu. Allergen information is available for every dish." },
      { question: "When are you open?", words: ["open", "opening", "hours", "close", "closed", "monday", "sunday", "lunch", "dinner"], answer: "Lunch is 12:00 to 14:30, Tuesday to Saturday, and dinner starts at 18:00. On Sunday we serve from 12:00 to 16:00. We are closed on Monday." },
      { question: "What is on the menu?", words: ["menu", "food", "dish", "dishes", "eat", "duck", "price", "prices", "cost"], answer: "The menu changes daily. Right now there is charred leek at 18, hand-dived scallops at 24 and dry-aged duck at 34." },
      { question: "Is there step-free access?", words: ["access", "wheelchair", "step", "stairs", "accessible"], answer: "Yes, through the rear entrance on Marlow Lane." },
      { question: "Where are you?", words: ["where", "address", "find", "location", "directions"], answer: "Unit 4, Lantern Row, up the stairs above the old market hall. Look for the awning and the brass plate." },
    ],
  },
  "auto-detailing": {
    business: "Vertex Auto Spa",
    greeting: "Hi. Ask me about packages, prices, mobile visits or booking.",
    lead: { label: "Book a detail", words: ["book", "booking", "appointment", "quote"], ask: "What car is it, and what would you like done?" },
    topics: [
      { question: "How much is a paint correction?", words: ["correction", "paint", "swirl", "swirls", "scratches", "polish"], answer: "Paint correction starts from £220. We measure the paint first, so you know it is safe to correct before you pay for anything." },
      { question: "What are the packages?", words: ["package", "packages", "price", "prices", "cost", "much", "valet", "studio", "concours"], answer: "Valet is £95 and takes 2 hours. Studio is £285 and takes a full day. Concours is £640 over 2 days and includes a ceramic coating." },
      { question: "Do you come to me?", words: ["mobile", "come", "home", "visit", "area", "areas", "cover"], answer: "Yes, within about twenty minutes of Northgate. We need power and water nearby. Concours work is always done at the studio." },
      { question: "How long does ceramic last?", words: ["ceramic", "coating", "last"], answer: "We use a two-year 9H coating, from £395, applied in our filtered booth." },
      { question: "When are you open?", words: ["open", "opening", "hours", "saturday", "sunday", "close"], answer: "Monday to Friday 08:00 to 18:00, and Saturday 09:00 to 14:00." },
    ],
  },
  "real-estate": {
    business: "Alder & Rowe",
    greeting: "Hello. I can suggest homes, explain how we work or arrange a valuation.",
    lead: { label: "Arrange a valuation", words: ["valuation", "sell", "selling", "viewing", "value"], ask: "What is the address, and are you selling, buying or both?" },
    topics: [
      { question: "Do you have anything under £500k?", words: ["under", "500k", "500000", "cheap", "cheapest", "budget", "apartment", "flat", "riverside"], answer: "Yes, 22 Wharf Walk in Riverside is £415,000. It has two bedrooms, a west-facing balcony and an allocated parking bay." },
      { question: "Any homes with 4 bedrooms?", words: ["bedroom", "bedrooms", "beds", "family", "house", "houses", "garden"], answer: "14 Alder Row is £895,000 and 9 Prospect Hill is £1,020,000, both with four bedrooms in Westfields. Willow Lane has five and is under offer." },
      { question: "What does a valuation cost?", words: ["cost", "fee", "fees", "free", "charge", "much"], answer: "Valuations are free. You get one in writing within two working days, and a fee is only agreed once an offer is accepted." },
      { question: "Which areas do you cover?", words: ["area", "areas", "cover", "where", "neighbourhood"], answer: "Westfields, Old Town, Riverside and North Quarter." },
      { question: "When are you open?", words: ["open", "opening", "hours", "saturday", "office", "close"], answer: "Monday to Friday 09:00 to 17:30, and Saturday 10:00 to 14:00, at 18 Hallam Street." },
    ],
  },
  barbershop: {
    business: "Sable & Shears",
    greeting: "Hello. Ask about prices, hours or walk-ins, or book a chair.",
    lead: { label: "Book a chair", words: ["book", "booking", "appointment", "chair", "slot"], ask: "Which service, and what day suits you?" },
    topics: [
      { question: "Do you take walk-ins?", words: ["walk", "walkin", "walkins", "wait", "queue"], answer: "Yes, if a chair is free. Saturdays fill up first, so book ahead for the weekend if you can." },
      { question: "How much is a skin fade?", words: ["fade", "skin", "price", "prices", "cost", "much", "cut", "haircut"], answer: "A skin fade is £34 and takes 45 minutes. Cut and finish is £38, and cut and beard is £58." },
      { question: "Do you do beards?", words: ["beard", "shave", "razor", "towel"], answer: "Yes. A beard sculpt is £26 and a hot towel shave is £42. Theo March looks after most of our beard work." },
      { question: "Do you cut children's hair?", words: ["child", "children", "childrens", "kid", "kids", "junior", "son"], answer: "Yes, a junior cut for under twelves is £24. We keep it short and calm." },
      { question: "When are you open?", words: ["open", "opening", "hours", "monday", "sunday", "saturday", "close", "closed", "late"], answer: "Tuesday to Friday 09:00 to 19:00, Saturday 08:00 to 18:00 and Sunday 10:00 to 16:00. We are closed on Monday." },
    ],
  },
  "home-service": {
    business: "Hollis Home Services",
    greeting: "Hi. I can answer questions about cleaning and repairs, or take the details for a quote.",
    lead: { label: "Get a quote", words: ["quote", "book", "booking", "estimate"], ask: "What do you need, and how big is the home?" },
    topics: [
      { question: "Do I need to be home?", words: ["home", "there", "key", "keys", "present"], answer: "No. Most clients give us a key or a code. We lock up, photograph the rooms and message you when we have finished." },
      { question: "How much does it cost?", words: ["cost", "price", "prices", "much", "hour", "hourly", "rate"], answer: "Standard cleaning is estimated from £14 per hour. You get a fixed price in writing before any work starts." },
      { question: "Are your cleaners checked?", words: ["checked", "check", "insured", "insurance", "trust", "safe", "background", "dbs"], answer: "Yes. Everyone is interviewed in person, referenced and holds a current background check. Every visit is insured." },
      { question: "Do you bring equipment?", words: ["equipment", "products", "bring", "supplies", "vacuum", "mop"], answer: "Yes, we bring products, cloths, mops and a vacuum. We are happy to use yours if you prefer." },
      { question: "How soon can you come?", words: ["soon", "tomorrow", "emergency", "today", "notice", "urgent", "fast"], answer: "Same-week visits are often available, and we keep two emergency slots a week." },
      { question: "Do you do small repairs?", words: ["repair", "repairs", "handyman", "shelf", "shelves", "tap", "fix", "assembly"], answer: "Yes. Shelves, curtain rails, flat-pack, dripping taps and sticking doors can all be done on the same visit." },
      { question: "What if something breaks?", words: ["break", "breaks", "broken", "broke", "damage", "damaged"], answer: "We tell you immediately and put right anything we cause, at no cost to you." },
    ],
  },
};

const wordsOf = (text: string) =>
  text.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter(Boolean);

export type Reply = { kind: "answer"; text: string } | { kind: "lead" } | { kind: "unknown" };

/** Exact questions win; otherwise the topic sharing the most distinct words. */
export function replyTo(profile: AssistantProfile, input: string): Reply {
  const said = new Set(wordsOf(input));
  const joined = wordsOf(input).join(" ");
  if (joined === wordsOf(profile.lead.label).join(" ")) return { kind: "lead" };
  const exact = profile.topics.find((t) => wordsOf(t.question).join(" ") === joined);
  if (exact) return { kind: "answer", text: exact.answer };

  const hits = (words: string[]) => words.filter((w) => said.has(w)).length;
  let best: Topic | undefined;
  let score = 0;
  for (const topic of profile.topics) {
    const n = hits(topic.words);
    if (n > score) [best, score] = [topic, n];
  }
  const leadScore = hits(profile.lead.words);
  if (leadScore > 0 && leadScore >= score) return { kind: "lead" };
  return best ? { kind: "answer", text: best.answer } : { kind: "unknown" };
}
