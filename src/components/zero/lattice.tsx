"use client";

import { type ComponentProps, useEffect, useRef } from "react";
import { cn } from "@/lib/zero/cn";
import {
  type LatticeOptions,
  type Mask,
  type Motion,
  mount,
} from "@/lib/zero/lattice";
import {
  type MaskName,
  type MotionName,
  masks,
  motions,
} from "@/lib/zero/lattice-motions";

type LatticeProps = Omit<ComponentProps<"canvas">, "children"> & {
  /** A motion by name, or a field of your own: (cell, scene) => 0–1. */
  motion?: MotionName | Motion;
  /** Distance between cells, in px. */
  pitch?: number;
  mask?: MaskName | Mask;
  speed?: number;
  paused?: boolean;
  /** Drive the clock yourself, in seconds, to scrub a motion or tie it to a scene. */
  time?: number;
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
 * It is decoration, hidden from screen readers: say what it stands for beside it (see Loader).
 */
function Lattice({
  motion = "sweep",
  pitch = 8,
  mask,
  speed = 1,
  paused = false,
  time,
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
    time,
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
    time,
    interactive,
    rest,
    bleed,
  ]);

  return (
    <canvas
      ref={canvas}
      data-slot="lattice"
      aria-hidden
      className={cn("block border-zero-line text-zero-accent", className)}
      {...props}
    />
  );
}

export { Lattice, type LatticeProps };
