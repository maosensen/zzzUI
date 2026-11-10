"use client";

import { type CSSProperties, useEffect, useState } from "react";
import { AccentSwitch } from "@/components/zero/accent-switch";
import { Badge } from "@/components/zero/badge";
import { Button } from "@/components/zero/button";
import { ArrowRightIcon } from "@/components/zero/icons";
import { Lattice } from "@/components/zero/lattice";
import { Loader } from "@/components/zero/loader";
import { Slider } from "@/components/zero/slider";
import { Switch } from "@/components/zero/switch";
import { stats } from "@/lib/zero/lattice";
import type { MaskName, MotionName } from "@/lib/zero/lattice-motions";

/*
 * The lab for the lattice. One dial sets the slant for everything on the page, so you can watch
 * the cells re-cut with the slabs; speed and pause go to every lattice; the accent switch shows
 * that the cells take their colour from the tokens. Everything written here is invented for it.
 */

const loaders: { motion: MotionName; mask?: MaskName; note: string }[] = [
  { motion: "sweep", note: "The sheen on a button, as cells" },
  { motion: "fill", note: "A hold button, filling and draining" },
  { motion: "charge", note: "A gauge charging, segment by segment" },
  { motion: "pulse", note: "Outlines leaving the centre" },
  { motion: "chase", note: "A lock turning" },
  { motion: "chase", mask: "frame", note: "The same, as a frame" },
  { motion: "scan", note: "A beam down the rows" },
  { motion: "levels", note: "Levels with bright caps" },
  { motion: "cascade", note: "Drops down the columns" },
  { motion: "static", note: "A signal breaking up" },
  { motion: "hazard", note: "Warning stripes on the march" },
  { motion: "pulse", mask: "diamond", note: "A marker, pulsing" },
];

const cards = [
  {
    tier: "rare",
    tone: "text-zero-rarity-rare",
    motion: "cascade",
    name: "Canal pass",
    line: "Opens the north locks for one night.",
  },
  {
    tier: "epic",
    tone: "text-zero-rarity-epic",
    motion: "terrain",
    name: "Night shell",
    line: "A coat that reads the weather before you do.",
  },
  {
    tier: "legendary",
    tone: "text-zero-rarity-legendary",
    motion: "pulse",
    name: "Gate key",
    line: "One of four. The other three are spoken for.",
  },
] as const;

function Readout() {
  const [now, setNow] = useState({ drawn: 0, fps: 0 });
  useEffect(() => {
    const id = setInterval(() => setNow({ ...stats }), 500);
    return () => clearInterval(id);
  }, []);
  return (
    <p className="font-mono text-zero-text-3 text-zero-xs tabular-nums">
      {now.drawn} drawing · {now.fps} fps
    </p>
  );
}

export function Lab() {
  const [slant, setSlant] = useState(14);
  const [speed, setSpeed] = useState(1);
  const [paused, setPaused] = useState(false);

  return (
    <div
      style={{ "--zero-slant": `${slant}deg` } as CSSProperties}
      className="min-h-svh bg-zero-ground text-zero-text"
    >
      <header className="sticky top-0 z-10 border-zero-line border-b-(length:--zero-stroke-thin) bg-zero-void">
        <div className="mx-auto flex max-w-[90rem] flex-wrap items-center gap-x-8 gap-y-3 px-4 py-3 sm:px-8">
          <p className="font-black font-zero text-zero-lg italic">Lattice</p>
          <label className="flex items-center gap-3 font-bold font-zero text-zero-xs italic">
            Slant
            <Slider
              min={0}
              max={30}
              value={slant}
              onValueChange={(value) => setSlant(value as number)}
              aria-label="Slant, in degrees"
              className="w-40"
            />
            <span className="w-8 font-mono not-italic tabular-nums">
              {slant}°
            </span>
          </label>
          <label className="flex items-center gap-3 font-bold font-zero text-zero-xs italic">
            Speed
            <Slider
              min={0.25}
              max={2}
              step={0.25}
              value={speed}
              onValueChange={(value) => setSpeed(value as number)}
              aria-label="Speed"
              className="w-32"
            />
            <span className="w-10 font-mono not-italic tabular-nums">
              {speed}×
            </span>
          </label>
          <label className="flex items-center gap-3 font-bold font-zero text-zero-xs italic">
            Pause
            <Switch checked={paused} onCheckedChange={setPaused} />
          </label>
          <AccentSwitch />
          <div className="ms-auto">
            <Readout />
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-[90rem] gap-20 px-4 py-12 sm:px-8">
        {/* a backdrop: the lattice fills the panel and answers the pointer */}
        <section className="grid gap-5">
          <h2 className="font-black font-zero text-zero-xl italic">
            A live backdrop
          </h2>
          <div className="relative isolate overflow-hidden bg-zero-void">
            <Lattice
              motion="terrain"
              pitch={14}
              bleed
              interactive
              speed={speed}
              paused={paused}
              className="absolute inset-0 -z-10 size-full [mask-image:linear-gradient(to_right,rgb(0_0_0/0.35),black_55%)]"
            />
            <div className="grid min-h-[26rem] content-end justify-items-start gap-5 p-8 sm:p-12">
              <Badge>Signal found</Badge>
              <p className="tilt origin-left font-black font-zero text-[clamp(2.75rem,6vw,5rem)] italic leading-[0.92]">
                Move through
                <br />
                <span className="text-zero-accent">the grid.</span>
              </p>
              <p className="max-w-md font-medium text-zero-md text-zero-text-2">
                The cells follow the pointer and ring where it has been. Click
                for one more ring. Under reduced motion it holds one frame.
              </p>
              <div className="flex gap-3">
                <Button>
                  Deploy
                  <ArrowRightIcon />
                </Button>
                <Button variant="secondary">Loadout</Button>
              </div>
            </div>
          </div>
        </section>

        {/* loaders: the same engine, small */}
        <section className="grid gap-5">
          <h2 className="font-black font-zero text-zero-xl italic">Loaders</h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {loaders.map(({ motion, mask, note }) => (
              <li
                key={`${motion}-${mask}`}
                className="grid justify-items-center gap-4 border-(length:--zero-stroke-thin) border-zero-line bg-zero-void px-4 pt-8 pb-4"
              >
                <Lattice
                  motion={motion}
                  mask={mask}
                  pitch={9}
                  speed={speed}
                  paused={paused}
                  className="h-[6.75rem] w-36"
                />
                <div className="grid justify-items-center gap-1 text-center">
                  <p className="font-black font-zero text-zero-sm italic">
                    {motion}
                    {mask ? ` · ${mask}` : ""}
                  </p>
                  <p className="font-medium text-zero-text-3 text-zero-xs">
                    {note}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-x-10 gap-y-6 border-(length:--zero-stroke-thin) border-zero-line bg-zero-void p-6">
            <div className="flex items-center gap-4">
              <Loader size="sm" motion="sweep" />
              <Loader size="md" motion="chase" />
              <Loader size="lg" motion="charge" />
            </div>
            <Button disabled>
              <Loader size="sm" motion="fill" className="text-zero-text-2" />
              Deploying
            </Button>
            <p className="flex items-center gap-3 font-medium text-zero-sm text-zero-text-2">
              <Loader size="sm" motion="scan" />
              Reading the route…
            </p>
            <p className="flex items-center gap-3 font-medium text-zero-danger text-zero-sm">
              <Loader
                size="sm"
                motion="hazard"
                label="Warning"
                className="text-zero-danger"
              />
              Gate 4 is shut tonight
            </p>
          </div>
        </section>

        {/* surfaces: a card's worth, in its rarity's colour */}
        <section className="grid gap-5">
          <h2 className="font-black font-zero text-zero-xl italic">
            Card surfaces
          </h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {cards.map((card) => (
              <li
                key={card.name}
                className="grid border-(length:--zero-stroke-thin) border-zero-line bg-zero-surface"
              >
                <div className="relative h-44 overflow-hidden bg-zero-void">
                  <Lattice
                    motion={card.motion}
                    pitch={11}
                    bleed
                    interactive
                    speed={speed}
                    paused={paused}
                    className={`absolute inset-0 size-full ${card.tone}`}
                  />
                </div>
                <div className="grid justify-items-start gap-2 p-5">
                  <Badge rarity={card.tier}>{card.tier}</Badge>
                  <p className="font-black font-zero text-zero-lg italic">
                    {card.name}
                  </p>
                  <p className="font-medium text-zero-sm text-zero-text-2">
                    {card.line}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
