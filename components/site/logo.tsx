import { LOGO_PATH } from "@/lib/logo-path";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 566 658" className={className} fill="currentColor" aria-hidden="true">
      <path d={LOGO_PATH} />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-3">
      <LogoMark className="h-8 w-auto" />
      <span className="font-display text-xl font-medium tracking-tight">Cryptic</span>
    </span>
  );
}
