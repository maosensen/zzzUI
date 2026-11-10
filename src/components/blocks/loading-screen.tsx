"use client";

import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { Button } from "@/components/zero/button";
import { CheckIcon } from "@/components/zero/icons/check";
import { Kbd } from "@/components/zero/kbd";
import { Lattice } from "@/components/zero/lattice";
import { Loader } from "@/components/zero/loader";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/zero/progress";
import { Slider } from "@/components/zero/slider";
import type { MotionName } from "@/lib/zero/lattice-motions";

/*
 * A loading screen that plays like a scene: four stages, each with its own motion on the lattice
 * behind, a progress bar that stalls and jumps the way real loading does, a tip per stage, and
 * the way in once it is done. Everything on screen is worked out from one number, the time, so
 * the bar under it can pause the scene, scrub it and play it again; R restarts it while focus is
 * in the screen. Under reduced motion it opens on the last frame, paused.
 *
 * In a game, drop the transport bar and drive `time` from your loader's real progress.
 */

type Stage = {
  title: string;
  tip: string;
  /** What the lattice does while this stage runs. */
  motion: MotionName;
  /** When it ends, in seconds. */
  until: number;
};

const stages: Stage[] = [
  {
    title: "Finding the relay",
    tip: "A crate held too long goes cold. Deliver before the gauge empties.",
    motion: "scan",
    until: 2.2,
  },
  {
    title: "Syncing your loadout",
    tip: "Scrapping is held, not tapped. A slip of the thumb costs nothing.",
    motion: "cascade",
    until: 4.8,
  },
  {
    title: "Waking the district",
    tip: "The canal is slower and safer. The bridge is neither.",
    motion: "levels",
    until: 7.2,
  },
  {
    title: "Opening the gate",
    tip: "Gate 4 shuts at midnight. Gate 2 never opened.",
    motion: "charge",
    until: 8.4,
  },
];

const LENGTH = 9.4;
const READY = stages[stages.length - 1].until;

/** Progress against time: it stalls and jumps, as loading does. */
const curve: [number, number][] = [
  [0, 0],
  [1.2, 9],
  [2.2, 24],
  [3.0, 31],
  [4.8, 58],
  [5.6, 63],
  [7.2, 91],
  [READY, 100],
];

/** Everything the screen shows at a moment. */
function at(time: number) {
  const ready = time >= READY;
  const stage = ready ? stages.length : stages.findIndex((s) => time < s.until);
  let percent = 100;
  for (let i = 1; i < curve.length; i++) {
    const [t0, p0] = curve[i - 1];
    const [t1, p1] = curve[i];
    if (time < t1) {
      percent = p0 + ((p1 - p0) * (time - t0)) / (t1 - t0);
      break;
    }
  }
  return { ready, stage, percent: Math.floor(percent) };
}

export function LoadingScreen() {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = useRef(0);

  // it plays by itself unless the system asks for reduced motion: then it opens finished
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      setTime(LENGTH);
    else setPlaying(true);
  }, []);

  useEffect(() => {
    if (!playing) return;
    last.current = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const dt = Math.min(0.1, (now - last.current) / 1000);
      last.current = now;
      setTime((t) => Math.min(LENGTH, t + dt));
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  // the scene ends and the play button turns into "play again"
  const ended = time >= LENGTH;
  useEffect(() => {
    if (ended) setPlaying(false);
  }, [ended]);

  const toggle = () => {
    if (ended) setTime(0);
    setPlaying((p) => (ended ? true : !p));
  };
  const restart = () => {
    setTime(0);
    setPlaying(true);
  };
  // R restarts from anywhere in the screen; Space and Enter belong to the button that has focus
  const keys = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "r" || event.key === "R") restart();
  };

  const { ready, stage, percent } = at(time);
  const current = stages[Math.min(stage, stages.length - 1)];

  return (
    <section
      aria-label="Loading screen"
      onKeyDown={keys}
      className="relative isolate grid min-h-[34rem] w-full max-w-5xl grid-rows-[1fr_auto] overflow-hidden rounded-zero-box border-(length:--zero-stroke) border-zero-ink bg-zero-void"
    >
      {/* the lattice: each stage has its own motion, on the scene's clock, so scrubbing moves it too */}
      <Lattice
        motion={ready ? "pulse" : current.motion}
        pitch={14}
        bleed
        time={time}
        className="absolute inset-0 -z-10 size-full [mask-image:linear-gradient(to_right,rgb(0_0_0/0.14)_35%,black_85%)]"
      />

      <div className="grid content-between gap-10 p-6 sm:p-10">
        <div className="grid justify-items-start gap-2">
          <p className="font-bold font-zero text-zero-text-3 text-zero-xs uppercase italic tracking-[0.12em]">
            District 7 · North gate
          </p>
          <h2 className="tilt origin-left font-black font-zero text-[clamp(2.5rem,7vw,4.5rem)] uppercase italic leading-[0.9]">
            Night
            <br />
            <span className="text-zero-accent">shift</span>
          </h2>
        </div>

        <div className="grid max-w-md gap-6">
          <ol className="grid gap-2">
            {stages.map((item, index) => {
              const state =
                index < stage ? "done" : index === stage ? "now" : "next";
              return (
                <li
                  key={item.title}
                  aria-current={state === "now" ? "step" : undefined}
                  className={`flex items-center gap-3 font-bold font-zero text-zero-sm italic ${
                    state === "done"
                      ? "text-zero-text-3"
                      : state === "now"
                        ? "text-zero-text"
                        : "text-zero-text-3"
                  }`}
                >
                  <span className="grid w-7 shrink-0 place-items-center">
                    {state === "done" ? (
                      <CheckIcon className="text-zero-accent" />
                    ) : state === "now" ? (
                      <Loader
                        size="sm"
                        motion="sweep"
                        label={null}
                        paused={!playing}
                      />
                    ) : (
                      <span className="h-[0.7em] w-[0.3em] -skew-x-(--zero-slant) bg-zero-line" />
                    )}
                  </span>
                  <span className={state === "done" ? "line-through" : ""}>
                    {item.title}
                  </span>
                </li>
              );
            })}
          </ol>

          <Progress value={percent} segments={20}>
            <ProgressLabel>{ready ? "Ready" : current.title}</ProgressLabel>
            <ProgressValue />
          </Progress>

          <div className="grid min-h-12 content-center">
            {ready ? (
              <div className="flex flex-wrap items-center gap-4">
                <Button size="lg">Start the shift</Button>
                <span className="flex items-center gap-1.5 font-medium text-zero-text-3 text-zero-xs">
                  <Kbd>Enter</Kbd> to start
                </span>
              </div>
            ) : (
              <p className="font-medium text-zero-sm text-zero-text-2">
                {current.tip}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* the transport: what you would not ship in a game, and what makes this a scene */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-zero-line border-t-(length:--zero-stroke-thin) bg-zero-void px-4 py-3 sm:px-6">
        <Button variant="secondary" size="sm" cut="both" onClick={toggle}>
          {ended ? "Play again" : playing ? "Pause" : "Play"}
        </Button>
        <Button variant="ghost" size="sm" cut="both" onClick={restart}>
          Restart
          <Kbd>R</Kbd>
        </Button>
        <Slider
          min={0}
          max={LENGTH}
          step={0.05}
          value={time}
          onValueChange={(value) => {
            setPlaying(false);
            setTime(value as number);
          }}
          aria-label="Time in the scene, in seconds"
          className="min-w-40 flex-1"
        />
        <span className="whitespace-nowrap text-right font-mono text-zero-text-3 text-zero-xs tabular-nums">
          {time.toFixed(1)} / {LENGTH.toFixed(1)} s
        </span>
      </div>
    </section>
  );
}
