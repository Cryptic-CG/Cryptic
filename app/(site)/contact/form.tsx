"use client";

import { type FormEvent, startTransition, useActionState, useEffect, useRef } from "react";
import { buttonClass } from "@/components/site/button";
import { site } from "@/lib/site";
import { sendEnquiry } from "./actions";
import { type ContactState, services } from "./fields";

const input =
  "w-full rounded-control border border-ink/50 bg-white px-4 py-3 text-lg outline-offset-0 focus:border-ink aria-invalid:border-[#a3221b] aria-invalid:border-2";

function draftLink(values: NonNullable<ContactState["values"]>) {
  const body = `Name: ${values.name}\nBusiness: ${values.business || "Not given"}\nService: ${values.service}\n\n${values.message}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry: ${values.service}`)}&body=${encodeURIComponent(body)}`;
}

const problems: Partial<Record<ContactState["status"], string>> = {
  unavailable: "The form can't send messages at the moment.",
  limited: "You have sent several messages in a short time.",
  failed: "Something went wrong and your message was not sent.",
};

export function ContactForm() {
  const [state, submit, pending] = useActionState(sendEnquiry, { status: "idle" } as ContactState);
  const form = useRef<HTMLFormElement>(null);
  const notice = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "invalid") form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
    else if (state.status !== "idle") notice.current?.focus();
  }, [state]);

  if (state.status === "sent")
    return (
      <div ref={notice} tabIndex={-1} role="status" className="rounded-frame bg-white p-8 outline-none sm:p-12">
        <h2 className="title-md">Your message has been sent</h2>
        <p className="mt-4 text-lg">
          Thank you, {state.values?.name}. We will reply to {state.values?.email}. If that address is wrong, email us at{" "}
          <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
    );

  const v = state.values;
  const err = (name: keyof NonNullable<ContactState["errors"]>) => state.errors?.[name];
  const aria = (name: keyof NonNullable<ContactState["errors"]>) =>
    err(name) ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {};

  return (
    <form
      ref={form}
      action={submit}
      noValidate
      onSubmit={(e: FormEvent<HTMLFormElement>) => {
        // Submitting by hand keeps what the visitor typed if something needs fixing.
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => submit(data));
      }}
      className="grid gap-7 sm:grid-cols-2"
    >
      <Row id="name" label="Name" error={err("name")}>
        <input id="name" name="name" autoComplete="name" required maxLength={120} defaultValue={v?.name} className={input} {...aria("name")} />
      </Row>
      <Row id="email" label="Email" error={err("email")}>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} defaultValue={v?.email} className={input} {...aria("email")} />
      </Row>
      <Row id="business" label="Business name (optional)" wide>
        <input id="business" name="business" autoComplete="organization" maxLength={160} defaultValue={v?.business} className={input} />
      </Row>
      <fieldset className="sm:col-span-2" {...(err("service") ? { "aria-describedby": "service-error" } : {})}>
        <legend className="text-lg font-medium">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {services.map((s) => (
            <label key={s} className="cursor-pointer rounded-control border border-ink/50 bg-white px-4 py-2.5 text-lg transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-plate has-focus-visible:outline-2 has-focus-visible:outline-offset-3">
              <input type="radio" name="service" value={s} required defaultChecked={v?.service === s} className="sr-only" {...aria("service")} />
              {s}
            </label>
          ))}
        </div>
        <Problem id="service" text={err("service")} />
      </fieldset>
      <Row id="message" label="About the project" hint="What does your business do, and what would you like to improve?" error={err("message")} wide>
        <textarea id="message" name="message" rows={6} required maxLength={5000} defaultValue={v?.message} className={input} {...aria("message")} />
      </Row>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {problems[state.status] && v && (
        <div ref={notice} tabIndex={-1} role="alert" className="rounded-control border-2 border-[#a3221b] bg-white p-5 text-lg outline-none sm:col-span-2">
          <p className="font-medium">{problems[state.status]}</p>
          <p className="mt-1">
            What you wrote is still here. You can{" "}
            <a className="text-link" href={draftLink(v)}>open it as an email</a> to {site.email}
            {state.status === "unavailable" ? "." : ", or try again in a few minutes."}
          </p>
        </div>
      )}
      <div className="sm:col-span-2">
        <button type="submit" disabled={pending} className={`${buttonClass("ink")} min-w-44 text-lg disabled:opacity-60`}>
          {pending ? "Sending" : "Send message"}
        </button>
        <p className="mt-4 text-lead">We use these details only to reply to your enquiry.</p>
      </div>
    </form>
  );
}

function Row({ id, label, hint, error, wide, children }: { id: string; label: string; hint?: string; error?: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="block text-lg font-medium">{label}</label>
      {hint && <p className="mt-1 text-lead">{hint}</p>}
      <div className="mt-2">{children}</div>
      <Problem id={id} text={error} />
    </div>
  );
}

function Problem({ id, text }: { id: string; text?: string }) {
  return text ? <p id={`${id}-error`} className="mt-2 font-medium text-[#a3221b]">{text}</p> : null;
}
