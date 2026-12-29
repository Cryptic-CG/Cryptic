import Image from "next/image";
import { LOGO_RING, LOGO_STAR } from "@/lib/logo-path";

const mask = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="19 12 528 634"><path d="${LOGO_RING}"/></svg>`,
)}")`;

/** Photos from the demos, placed so a bright part falls inside the ring and keeps its outline clear. */
const pieces = [
  { src: "homes-alder-row", area: "col-start-1 row-start-1", at: "78% 70%" },
  { src: "barber-room", area: "col-start-2 row-start-1", at: "62% 0%", zoom: 1.5 },
  { src: "restaurant-leeks", area: "col-start-1 row-start-2", at: "72% 50%", zoom: 1.25 },
  { src: "home-living", area: "col-start-1 row-start-3", at: "60% 40%" },
  { src: "homes-prospect-hill", area: "col-start-2 row-start-3", at: "55% 40%" },
] as { src: string; area: string; at: string; zoom?: number }[];

/** The Cryptic mark with our demo work showing through it. */
export function WorkMark({ className = "" }: { className?: string }) {
  return (
    <div role="img" aria-label="The Cryptic logo, filled with photographs from our demo sites" className={`relative aspect-[528/634] ${className}`}>
      <div
        className="grid size-full grid-cols-2 grid-rows-[1fr_0.8fr_1fr] gap-1"
        style={{ maskImage: mask, WebkitMaskImage: mask, maskSize: "100% 100%", WebkitMaskSize: "100% 100%" }}
      >
        {pieces.map((p, i) => (
          <div key={p.src} className={`wipe relative overflow-hidden ${p.area}`} style={{ animationDelay: `${i * 110}ms`, animationFillMode: "backwards" }}>
            <Image src={`/photos/${p.src}.jpg`} alt="" fill preload sizes="(min-width: 1024px) 20vw, 40vw" className="object-cover" style={{ objectPosition: p.at, transform: `scale(${p.zoom ?? 1})`, transformOrigin: p.at }} />
          </div>
        ))}
      </div>
      <svg viewBox="19 12 528 634" className="absolute inset-0 size-full text-metal" fill="currentColor" aria-hidden="true">
        <path d={LOGO_STAR} />
      </svg>
    </div>
  );
}
