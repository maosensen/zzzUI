"use client";

import { useState } from "react";
import { Lattice } from "@/components/zero/lattice";
import { ToggleGroup, ToggleGroupItem } from "@/components/zero/toggle-group";
import type { MotionName } from "@/lib/zero/lattice-motions";

const names: MotionName[] = [
  "sweep",
  "fill",
  "charge",
  "pulse",
  "chase",
  "scan",
  "levels",
  "cascade",
  "static",
  "hazard",
];

export default function LatticeMotions() {
  const [motion, setMotion] = useState<MotionName>("chase");
  return (
    <div className="grid w-full justify-items-center gap-6">
      <Lattice motion={motion} pitch={12} className="h-48 w-full max-w-md" />
      <ToggleGroup
        value={[motion]}
        onValueChange={([next]) => next && setMotion(next as MotionName)}
        variant="secondary"
        size="sm"
        aria-label="Motion"
        className="flex-wrap justify-center"
      >
        {names.map((name) => (
          <ToggleGroupItem key={name} value={name}>
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
