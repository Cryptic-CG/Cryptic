import type { ReactNode } from "react";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-ink">
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
