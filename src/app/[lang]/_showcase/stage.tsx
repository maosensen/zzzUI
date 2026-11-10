"use client";

import Link from "next/link";
import {
  type KeyboardEvent,
  type ReactNode,
  useId,
  useRef,
  useState,
} from "react";
import { Hud } from "@/components/blocks/hud";
import { Leaderboard } from "@/components/blocks/leaderboard";
import { LoadingScreen } from "@/components/blocks/loading-screen";
import { PauseMenu } from "@/components/blocks/pause-menu";
import { SettingsMenu } from "@/components/blocks/settings-menu";
import { TitleScreen } from "@/components/blocks/title-screen";
import { ArrowRightIcon } from "@/components/zero/icons";
import { Kbd } from "@/components/zero/kbd";
import { usePick } from "@/lib/i18n/client";
import { CopyButton } from "../docs/_components/copy-button";

/*
 * The loadout: the first screen is a game's loadout screen. The slots down the side are blocks,
 * the stage shows the chosen one working, and the bar under it names what it is built from and
 * the command that installs it. Every block is mounted at once in the same grid cell, so the stage
 * is as tall as the tallest and never jumps; the ones not chosen are invisible and inert. Choosing
 * one wipes it in on the slant (stage-in, globals.css).
 */

type Slot = {
  slug: string;
  name: string;
  line: { en: string; zh: string };
  parts: string[];
  block: ReactNode;
};

const slots: Slot[] = [
  {
    slug: "loading-screen",
    name: "Loading screen",
    line: {
      en: "Four stages on a live lattice; pause it, drag the timeline, play it again.",
      zh: "四个阶段的点阵演出，可以暂停、拖动时间轴、重新播放。",
    },
    parts: ["lattice", "loader", "progress", "slider"],
    block: <LoadingScreen />,
  },
  {
    slug: "title-screen",
    name: "Title screen",
    line: {
      en: "A glitching title, a menu for the arrow keys, the news and the key hints.",
      zh: "带故障效果的标题、可用方向键操作的菜单、新闻面板和按键提示。",
    },
    parts: ["badge", "kbd"],
    block: <TitleScreen />,
  },
  {
    slug: "hud",
    name: "HUD",
    line: {
      en: "Gauges that leave a trail, a hotbar with cooldowns, objectives that strike through.",
      zh: "会留下残影的数值条、带冷却时间的快捷栏、完成后划掉的任务目标。",
    },
    parts: ["gauge", "inventory", "objectives", "counter", "cut-in"],
    block: <Hud />,
  },
  {
    slug: "pause-menu",
    name: "Pause menu",
    line: {
      en: "The run so far and the ways out of it; abandoning is held, so it never happens by a slip.",
      zh: "本局战况与继续、设置等选项；放弃本局需按住确认，以免误触。",
    },
    parts: ["button", "hold-button", "stats", "gauge", "kbd"],
    block: <PauseMenu />,
  },
  {
    slug: "settings-menu",
    name: "Settings menu",
    line: {
      en: "Display, audio and controls in tabs; restoring the defaults is held.",
      zh: "画面、音频、操作分标签页设置；恢复默认需按住确认。",
    },
    parts: ["tabs", "select", "slider", "switch", "radio-group", "hold-button"],
    block: <SettingsMenu />,
  },
  {
    slug: "leaderboard",
    name: "Leaderboard",
    line: {
      en: "Periods as tabs, the top three marked by rarity, your own row pinned.",
      zh: "按周期分标签页，前三名按稀有度着色，自己所在的行始终可见。",
    },
    parts: ["table", "tabs", "avatar", "badge"],
    block: <Leaderboard />,
  },
];

export function Stage({ lead }: { lead: ReactNode }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const id = useId();
  const { pick, link } = usePick();
  const slot = slots[active];
  const install = `pnpm dlx shadcn@latest add @zzzui/${slot.slug}`;

  const choose = (next: number) => {
    setActive(next);
    tabs.current?.querySelectorAll("button")[next]?.focus();
  };

  // a vertical tab list: up and down move, Home and End jump, the number keys pick directly
  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    const count = slots.length;
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[
      event.key
    ];
    if (step) {
      event.preventDefault();
      choose((active + step + count) % count);
    } else if (event.key === "Home") {
      event.preventDefault();
      choose(0);
    } else if (event.key === "End") {
      event.preventDefault();
      choose(count - 1);
    } else if (/^[1-9]$/.test(event.key) && Number(event.key) <= count) {
      event.preventDefault();
      choose(Number(event.key) - 1);
    }
  };

  return (
    <div className="grid gap-x-10 gap-y-10 lg:grid-cols-[19rem_minmax(0,1fr)]">
      <div className="grid content-start gap-10">
        {lead}
        <div className="grid gap-3">
          <p
            id={`${id}-label`}
            className="font-bold font-zero text-zero-text-3 text-zero-xs uppercase italic tracking-[0.12em]"
          >
            {pick({ en: "Pick a block", zh: "选择代码块" })}
          </p>
          <div
            ref={tabs}
            role="tablist"
            aria-labelledby={`${id}-label`}
            aria-orientation="vertical"
            onKeyDown={move}
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:grid lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {slots.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  id={`${id}-tab-${index}`}
                  aria-selected={selected}
                  aria-controls={`${id}-panel-${index}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  className={`slab slab-cut-end flex shrink-0 items-center justify-between gap-6 font-black font-zero text-zero-md italic outline-none transition-[translate] duration-(--zero-dur-fast) ease-(--zero-ease-out) [--slab-h:var(--height-zero-lg)] [--slab-px:1rem] focus-visible:[--slab-gap-fill:var(--color-zero-ink)] focus-visible:[--slab-gap:var(--zero-stroke-thin)] focus-visible:[--slab-line:var(--color-zero-focus)] ${
                    selected
                      ? "[--slab-fill:var(--color-zero-accent)] [--slab-ink:var(--color-zero-ink)] lg:translate-x-3"
                      : "text-zero-text-2 hover:[--slab-fill:var(--color-zero-lifted)] hover:[--slab-ink:var(--color-zero-text)]"
                  }`}
                >
                  {item.name}
                  <span
                    aria-hidden
                    className={`font-bold font-zero-text text-zero-xs not-italic tabular-nums max-lg:hidden ${selected ? "" : "text-zero-text-3"}`}
                  >
                    {index + 1}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="flex items-center gap-2 font-medium text-zero-text-3 text-zero-xs max-lg:hidden">
            {pick({ en: null, zh: <span>按</span> })}
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd>
            <span>{pick({ en: "or", zh: "或" })}</span>
            <Kbd>1</Kbd>–<Kbd>{slots.length}</Kbd>
            <span>{pick({ en: "to switch", zh: "切换" })}</span>
          </p>
        </div>
      </div>

      <div className="grid min-w-0 content-start gap-4">
        <div className="grid min-w-0">
          {slots.map((item, index) => {
            const selected = index === active;
            return (
              <div
                key={item.slug}
                role="tabpanel"
                id={`${id}-panel-${index}`}
                aria-labelledby={`${id}-tab-${index}`}
                inert={!selected}
                className={`grid min-w-0 place-items-center [grid-area:1/1] ${
                  selected
                    ? "animate-stage-in motion-reduce:animate-none"
                    : "invisible [&_*]:invisible!"
                }`}
              >
                {item.block}
              </div>
            );
          })}
        </div>

        {/* what the chosen block is made of, and how to get it */}
        <div className="grid gap-4 bg-zero-void p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-5">
          <div className="grid min-w-0 gap-2">
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-black font-zero text-zero-lg italic">
                {slot.name}
              </span>
              <span className="font-medium text-zero-sm text-zero-text-2">
                {pick(slot.line)}
              </span>
            </p>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-bold font-zero text-zero-xs italic">
              <span className="text-zero-text-3">
                {pick({ en: "Built from", zh: "所用组件" })}
              </span>
              {slot.parts.map((part) => (
                <Link
                  key={part}
                  href={link(`/docs/${part}`)}
                  className="text-zero-text-2 underline decoration-zero-line decoration-2 underline-offset-4 outline-none hover:text-zero-accent focus-visible:text-zero-focus"
                >
                  {part}
                </Link>
              ))}
            </p>
          </div>
          <div className="flex min-w-0 items-center gap-2">
            <code className="min-w-0 truncate font-mono text-[0.8125rem] text-zero-text-2">
              <span className="text-zero-text-3">$ </span>
              {install}
            </code>
            <CopyButton text={install} />
            <Link
              href={link(`/docs/blocks/${slot.slug}`)}
              aria-label={pick({
                en: `${slot.name} docs`,
                zh: `${slot.name} 文档`,
              })}
              className="inline-flex size-(--height-zero-sm) shrink-0 items-center justify-center text-zero-text-2 outline-none hover:text-zero-accent focus-visible:text-zero-focus"
            >
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
