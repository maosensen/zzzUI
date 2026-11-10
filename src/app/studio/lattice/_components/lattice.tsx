"use client";

import { type ComponentProps, useEffect, useRef } from "react";
import { cn } from "@/lib/zero/cn";
import {
  type LatticeOptions,
  type Mask,
  type Motion,
  mount,
} from "../_engine/lattice";
import {
  type MaskName,
  type MotionName,
  masks,
  motions,
} from "../_engine/motions";

type LatticeProps = Omit<ComponentProps<"canvas">, "children"> & {
  /** A motion by name, or a field of your own: (cell, scene) => 0–1. */
  motion?: MotionName | Motion;
  /** Distance between cells, in px. */
  pitch?: number;
  mask?: MaskName | Mask;
  speed?: number;
  paused?: boolean;
  /** Follow the pointer and ripple where it goes. */
  interactive?: boolean;
  /** Show the unlit cells as a faint grid. */
  rest?: boolean;
  /** Fill the whole box (a backdrop); otherwise the lattice is a slab with its ends cut. */
  bleed?: boolean;
};

/**
 * A lattice of cells cut on the slant, lit by a motion. It takes the text colour for lit cells
 * and the border colour for the grid at rest, so `text-zero-rarity-epic` recolours it like an icon.
 * It is decoration: say what it stands for beside it (see Loader).
 */
export function Lattice({
  motion = "sweep",
  pitch = 8,
  mask,
  speed = 1,
  paused = false,
  interactive = false,
  rest = true,
  bleed = false,
  className,
  ...props
}: LatticeProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const handle = useRef<ReturnType<typeof mount>>(null);
  const options: LatticeOptions = {
    motion: typeof motion === "string" ? motions[motion] : motion,
    mask: typeof mask === "string" ? masks[mask] : mask,
    pitch,
    speed,
    paused,
    interactive,
    rest,
    bleed,
  };
  const latest = useRef(options);
  latest.current = options;

  useEffect(() => {
    if (!canvas.current) return;
    const mounted = mount(canvas.current, latest.current);
    handle.current = mounted;
    return () => {
      mounted.destroy();
      handle.current = null;
    };
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: the options object is new every render; these are its parts
  useEffect(() => {
    handle.current?.update(latest.current);
  }, [
    options.motion,
    options.mask,
    pitch,
    speed,
    paused,
    interactive,
    rest,
    bleed,
  ]);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className={cn("block border-zero-line text-zero-accent", className)}
      {...props}
    />
  );
}

const sizes = {
  sm: { pitch: 4, className: "h-5 w-7" },
  md: { pitch: 5, className: "h-10 w-[3.25rem]" },
  lg: { pitch: 7, className: "h-[4.5rem] w-24" },
} as const;

/** A loader: a small lattice that says something is happening, and says so to a screen reader. */
export function Loader({
  motion = "sweep",
  mask,
  size = "md",
  label = "Loading",
  className,
}: {
  motion?: MotionName;
  mask?: MaskName;
  size?: keyof typeof sizes;
  label?: string;
  className?: string;
}) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: an output element is for a form's result
    <span role="status" aria-label={label} className="inline-flex shrink-0">
      {/* the class goes to the canvas: its text colour is the colour of the lit cells */}
      <Lattice
        motion={motion}
        mask={mask}
        pitch={sizes[size].pitch}
        className={cn(sizes[size].className, className)}
      />
    </span>
  );
}
