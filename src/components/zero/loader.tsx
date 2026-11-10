"use client";

import { Lattice } from "@/components/zero/lattice";
import { cn } from "@/lib/zero/cn";
import type { MaskName, MotionName } from "@/lib/zero/lattice-motions";

/*
 * A loader: a small lattice that says something is happening. Three sizes, any of the lattice's
 * motions, and the colour of the text class you give it. It reports itself as a status with a
 * label ("Loading" unless you say what); pass `label={null}` when the text beside it already says.
 */

const sizes = {
  sm: { pitch: 4, className: "h-5 w-7" },
  md: { pitch: 5, className: "h-10 w-[3.25rem]" },
  lg: { pitch: 7, className: "h-[4.5rem] w-24" },
} as const;

type LoaderProps = {
  motion?: MotionName;
  mask?: MaskName;
  size?: keyof typeof sizes;
  /** What a screen reader hears; `null` when the text beside it already says so. */
  label?: string | null;
  speed?: number;
  paused?: boolean;
  /** Goes to the canvas: `text-*` colours the lit cells, `border-*` the grid at rest. */
  className?: string;
};

function Loader({
  motion = "sweep",
  mask,
  size = "md",
  label = "Loading",
  speed,
  paused,
  className,
}: LoaderProps) {
  const lattice = (
    <Lattice
      motion={motion}
      mask={mask}
      pitch={sizes[size].pitch}
      speed={speed}
      paused={paused}
      className={cn(sizes[size].className, className)}
    />
  );
  if (label === null)
    return (
      <span data-slot="loader" className="inline-flex shrink-0">
        {lattice}
      </span>
    );
  return (
    // biome-ignore lint/a11y/useSemanticElements: an output element is for a form's result
    <span
      data-slot="loader"
      role="status"
      aria-label={label}
      className="inline-flex shrink-0"
    >
      {lattice}
    </span>
  );
}

export { Loader, type LoaderProps };
