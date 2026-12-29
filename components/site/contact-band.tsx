import { site } from "@/lib/site";
import { ButtonLink } from "./button";

export function ContactBand({
  title = "Tell us what your business needs.",
  text = "Describe the problem in your own words. You don't need a brief or any technical detail to start.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="on-dark band bg-ink text-metal">
      <div className="wrap grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
        <h2 className="title-xl">{title}</h2>
        <div>
          <p className="lede text-ash">{text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <ButtonLink href="/contact">Start a project</ButtonLink>
            <a href={`mailto:${site.email}`} className="text-link">
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
