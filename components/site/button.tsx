import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex min-h-12 items-center justify-center rounded-control px-6 text-base font-medium transition-colors duration-200";

const styles = {
  metal: "bg-metal text-ink hover:bg-white",
  ink: "bg-ink text-plate hover:bg-[#33312f]",
  outline: "border border-current/35 hover:border-current",
};

export function ButtonLink({
  href,
  tone = "metal",
  className = "",
  children,
}: {
  href: string;
  tone?: keyof typeof styles;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={`${base} ${styles[tone]} ${className}`}>
      {children}
    </Link>
  );
}

export const buttonClass = (tone: keyof typeof styles) => `${base} ${styles[tone]}`;
