import type { Metadata } from "next";
import { ButtonLink } from "@/components/site/button";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="bg-ink">
      <Header />
      <main id="main" className="on-dark bg-ink text-metal">
        <div className="wrap flex min-h-[70svh] flex-col items-start justify-center py-20">
          <h1 className="title-xl">This page doesn&apos;t exist</h1>
          <p className="lede mt-6 max-w-xl text-ash">The address may be mistyped, or the page may have moved.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/">Go to the homepage</ButtonLink>
            <ButtonLink href="/demos" tone="outline">Explore our work</ButtonLink>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
