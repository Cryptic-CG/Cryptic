"use client";

import { type FormEvent, type ReactNode, useEffect, useRef, useState } from "react";

/** Demo forms validate like real ones, then say plainly that nothing was sent. */
export function DemoForm({
  action,
  done,
  buttonClass,
  className = "",
  children,
}: {
  action: string;
  done: string;
  buttonClass: string;
  className?: string;
  children: ReactNode;
}) {
  const [sent, setSent] = useState(false);
  const message = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sent) message.current?.focus();
  }, [sent]);

  if (sent)
    return (
      <div ref={message} tabIndex={-1} role="status" className={`outline-none ${className}`}>
        <p className="text-xl font-semibold">Your details look good.</p>
        <p className="mt-3 max-w-prose leading-relaxed">This is a demonstration, so nothing was sent. {done}</p>
        <button type="button" onClick={() => setSent(false)} className="mt-6 min-h-11 underline underline-offset-4">
          Fill it in again
        </button>
      </div>
    );

  return (
    <form
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        setSent(true);
      }}
      className={className}
    >
      <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">{children}</div>
      <button type="submit" className={`mt-8 ${buttonClass}`}>
        {action}
      </button>
    </form>
  );
}

export function Field({ label, wide, children }: { label: string; wide?: boolean; children: ReactNode }) {
  return (
    <label className={`flex flex-col gap-2 ${wide ? "sm:col-span-2" : ""}`}>
      <span className="text-[0.95rem] font-medium">{label}</span>
      {children}
    </label>
  );
}
