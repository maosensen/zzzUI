"use client";

import { Lattice } from "@/components/zero/lattice";
import type { Motion } from "@/lib/zero/lattice";

// A motion says how lit a cell is, 0 to 1. u runs across and v down, 0 at the centre;
// t is the time in seconds. Keep it outside the component, so it is the same function each render.
const tide: Motion = ({ u, v, seed }, { t }) => {
  const wave = Math.sin(u * 2.4 + Math.sin(v * 1.8 + t) - t * 1.6);
  return wave > 0.2 ? 0.3 + 0.7 * wave * (0.6 + 0.4 * seed) : 0;
};

export default function LatticeCustom() {
  return (
    <Lattice
      motion={tide}
      pitch={10}
      mask="diamond"
      className="size-56 text-zero-rarity-rare"
    />
  );
}
