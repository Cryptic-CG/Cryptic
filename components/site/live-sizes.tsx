"use client";

import { useEffect, useRef, useState } from "react";

const sizes = [
  { name: "Desktop", width: 1280 },
  { name: "Tablet", width: 768 },
  { name: "Phone", width: 390 },
];

/** The real demo page in a frame, resized so visitors can watch the layout adapt. */
export function LiveSizes({ src, title }: { src: string; title: string }) {
  const [picked, setPicked] = useState<number>();
  const [room, setRoom] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current!;
    const watch = new ResizeObserver(([entry]) => setRoom(entry.contentRect.width));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  const width = picked ?? (room && room < 640 ? 390 : 1280);
  const scale = room ? Math.min(1, room / width) : 1;
  const height = room < 640 ? 520 : 680;

  return (
    <div>
      <div role="group" aria-label="Preview size" className="inline-flex gap-1 rounded-control bg-ink/10 p-1">
        {sizes.map((s) => (
          <button
            key={s.name}
            type="button"
            aria-pressed={width === s.width}
            onClick={() => setPicked(s.width)}
            className="min-h-11 rounded-lg px-4 font-medium transition-colors aria-pressed:bg-ink aria-pressed:text-plate"
          >
            {s.name}
          </button>
        ))}
      </div>
      <div ref={box} className="mt-6 flex justify-center overflow-hidden" style={{ height }}>
        {room > 0 && (
          <div
            className="shrink-0 overflow-hidden rounded-frame bg-ink transition-[width] duration-700 ease-settle motion-reduce:transition-none"
            style={{ width: width * scale, height }}
          >
            <iframe
              src={src}
              title={title}
              loading="lazy"
              className="origin-top-left border-0"
              style={{ width, height: height / scale, transform: `scale(${scale})` }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
