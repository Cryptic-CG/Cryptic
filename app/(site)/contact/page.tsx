import type { Metadata } from "next";
import { site } from "@/lib/site";
import { CopyEmail } from "./copy-email";
import { ContactForm } from "./form";

export const metadata: Metadata = {
  title: "Start a project",
  description: "Tell Cryptic about your website, chatbot or custom AI project, or email support@cryptic.technology.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <section className="bg-metal text-ink">
      <div className="wrap grid gap-14 pt-14 pb-24 sm:pt-20 lg:grid-cols-[1fr_1.25fr] lg:gap-24 lg:pb-36">
        <div className="self-start lg:sticky lg:top-32">
          <h1 className="title-xl">Tell us about your project</h1>
          <p className="lede mt-7 max-w-md text-lead">A few sentences are enough. If you have a website already, include its address.</p>
          <div className="mt-10 border-t border-ink/25 pt-6">
            <h2 className="text-lg font-medium">Prefer email?</h2>
            <a href={`mailto:${site.email}`} className="title-md text-link mt-2 inline-block break-all">{site.email}</a>
            <div><CopyEmail /></div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
