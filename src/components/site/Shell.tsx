import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Pipe, type PipePoint, type PipeTone } from "./Pipe";

/** Centered page column. The pipe is drawn against this box, so x values line up between sections. */
export function Shell({
  pipe,
  tone = "grey",
  className,
  children,
}: {
  pipe?: PipePoint[];
  tone?: PipeTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className="relative mx-auto w-full max-w-[1240px]">
      {pipe ? <Pipe points={pipe} tone={tone} /> : null}
      <div className={cn("relative z-[2] pr-6 pl-12 md:px-0", className)}>{children}</div>
    </div>
  );
}
