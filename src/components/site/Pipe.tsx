import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

/** x is a percentage of the shell width; y is a CSS length measured from the section top. */
export type PipePoint = { x: number; y: string };
export type PipeTone = "grey" | "light" | "blue" | "coral";

const TONE: Record<PipeTone, string> = {
  grey: "bg-pipe-grey",
  light: "bg-pipe-light",
  blue: "bg-primary",
  coral: "bg-coral",
};

const COLLAR_OFFSET = "30px";

export function Pipe({
  points,
  tone,
  mobile = true,
}: {
  points: PipePoint[];
  tone: PipeTone;
  mobile?: boolean;
}) {
  const color = TONE[tone];
  const parts: { key: string; style: CSSProperties; collar?: boolean }[] = [];

  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    if (!a || !b) continue;

    if (a.x === b.x) {
      parts.push({
        key: `v${i}`,
        style: {
          left: `calc(${a.x}% - var(--pipe) / 2)`,
          top: `calc((${a.y}) - var(--pipe) / 2)`,
          width: "var(--pipe)",
          height: `calc((${b.y}) - (${a.y}) + var(--pipe))`,
        },
      });
      const collar = (y: string): CSSProperties => ({
        left: `calc(${a.x}% - var(--pipe) / 2 - 3px)`,
        top: `calc(${y})`,
        width: "calc(var(--pipe) + 6px)",
        height: "9px",
      });
      if (i > 0) {
        parts.push({ key: `c${i}a`, collar: true, style: collar(`(${a.y}) + ${COLLAR_OFFSET}`) });
      }
      if (i < points.length - 2) {
        parts.push({
          key: `c${i}b`,
          collar: true,
          style: collar(`(${b.y}) - ${COLLAR_OFFSET} - 9px`),
        });
      }
    } else {
      const from = Math.min(a.x, b.x);
      const to = Math.max(a.x, b.x);
      parts.push({
        key: `h${i}`,
        style: {
          left: `calc(${from}% - var(--pipe) / 2)`,
          top: `calc((${a.y}) - var(--pipe) / 2)`,
          width: `calc(${to - from}% + var(--pipe))`,
          height: "var(--pipe)",
        },
      });
    }
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
      <div className="hidden md:block">
        {parts.map((part) => (
          <span
            key={part.key}
            style={part.style}
            className={cn("absolute", color, part.collar ? "rounded-[2px]" : "rounded-full")}
          />
        ))}
      </div>
      {mobile ? (
        <div className="md:hidden">
          <span className={cn("absolute inset-y-0 left-[18px] w-[8px]", color)} />
          <span className={cn("absolute top-10 left-[15px] h-[8px] w-[14px] rounded-[2px]", color)} />
          <span
            className={cn("absolute bottom-10 left-[15px] h-[8px] w-[14px] rounded-[2px]", color)}
          />
        </div>
      ) : null}
    </div>
  );
}
