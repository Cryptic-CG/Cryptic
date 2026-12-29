"use client";

import { type CSSProperties, type FormEvent, useEffect, useRef, useState } from "react";
import { assistants, replyTo } from "@/lib/assistants";
import type { WorkSlug } from "@/lib/work";

export type Lead = { need?: string; name?: string; contact?: string };
type Message = { from: "bot" | "you"; text: string };
type Step = "chat" | "need" | "name" | "contact";

const cancelWords = /^(cancel|stop|no|never ?mind)$/i;

/** The working demo assistant. Used on the homepage and inside every demo site. */
export function Assistant({
  slug,
  accent,
  accentFg,
  onLead,
  className = "",
}: {
  slug: WorkSlug;
  accent: string;
  accentFg: string;
  onLead?: (lead: Lead) => void;
  className?: string;
}) {
  const profile = assistants[slug];
  const [messages, setMessages] = useState<Message[]>([{ from: "bot", text: profile.greeting }]);
  const [step, setStep] = useState<Step>("chat");
  const [lead, setLead] = useState<Lead>({});
  const [asked, setAsked] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages]);

  function updateLead(next: Lead) {
    setLead(next);
    onLead?.(next);
  }

  function send(raw: string) {
    const text = raw.trim().slice(0, 300);
    if (!text) return;
    setDraft("");
    const say = (reply: string) => setMessages((m) => [...m, { from: "you", text }, { from: "bot", text: reply }]);

    if (step !== "chat" && cancelWords.test(text)) {
      setStep("chat");
      updateLead({});
      return say("No problem, I have cleared that. What else would you like to know?");
    }
    if (step === "need") {
      updateLead({ need: text });
      setStep("name");
      return say("Thanks. What name should I put on this?");
    }
    if (step === "name") {
      updateLead({ ...lead, name: text });
      setStep("contact");
      return say("And the best email or phone number to reply to?");
    }
    if (step === "contact") {
      const looksRight = /\S+@\S+\.\S+/.test(text) || text.replace(/\D/g, "").length >= 7;
      if (!looksRight) return say("That doesn't look like an email or phone number. Could you check it?");
      updateLead({ ...lead, contact: text });
      setStep("chat");
      return say(`That is everything. On a live site this would now go to ${profile.business}. This is a demo, so nothing was sent.`);
    }

    const reply = replyTo(profile, text);
    if (reply.kind === "lead") {
      updateLead({});
      setStep("need");
      return say(profile.lead.ask);
    }
    setAsked((a) => [...a, text]);
    say(
      reply.kind === "answer"
        ? reply.text
        : `I don't have an answer to that, and I won't guess. I can pass your question to the team if you choose “${profile.lead.label}”.`,
    );
  }

  const suggestions =
    step === "chat"
      ? [...profile.topics.map((t) => t.question).filter((q) => !asked.includes(q)).slice(0, 3), profile.lead.label]
      : ["Cancel"];

  return (
    <div
      style={{ "--chat": accent, "--chat-fg": accentFg } as CSSProperties}
      className={`flex flex-col overflow-hidden bg-white font-sans text-ink ${className}`}
    >
      <div className="bg-(--chat) px-5 py-4 text-(--chat-fg)">
        <p className="font-medium">{profile.business}</p>
        <p className="text-sm">Demo assistant, answers from a fixed set of facts</p>
      </div>
      <div
        ref={log}
        role="log"
        aria-label={`Conversation with ${profile.business}`}
        tabIndex={0}
        className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-5 outline-offset-[-4px]"
      >
        {messages.map((m, i) => (
          <p
            key={i}
            className={`arrive max-w-[85%] rounded-2xl px-4 py-2.5 leading-snug [overflow-wrap:anywhere] ${
              m.from === "you" ? "self-end rounded-br-md bg-(--chat) text-(--chat-fg)" : "self-start rounded-bl-md bg-plate"
            }`}
          >
            <span className="sr-only">{m.from === "you" ? "You: " : "Assistant: "}</span>
            {m.text}
          </p>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 px-5 pb-4">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => send(s)}
            className="min-h-10 rounded-full border border-ink/25 px-3.5 py-1.5 text-left text-sm transition-colors hover:border-ink"
          >
            {s}
          </button>
        ))}
      </div>
      <form
        onSubmit={(e: FormEvent) => {
          e.preventDefault();
          send(draft);
        }}
        className="flex border-t border-ink/15"
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={300}
          aria-label="Your message"
          placeholder={step === "chat" ? "Ask a question" : "Type your answer"}
          autoComplete="off"
          className="min-h-14 min-w-0 flex-1 px-5 outline-offset-[-3px] placeholder:text-lead"
        />
        <button type="submit" className="px-5 font-medium outline-offset-[-3px] hover:bg-plate">
          Send
        </button>
      </form>
    </div>
  );
}
