import Link from "next/link";
import { buttonVariants } from "@/components/zero/button";
import { ArrowRightIcon } from "@/components/zero/icons";
import { Lattice } from "@/components/zero/lattice";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/zero/tabs";
import { SETUP_PROMPT } from "@/lib/agent-prompt";
import { enter, type LangProps, link, pick } from "@/lib/i18n/server";
import { JsonLd } from "@/lib/seo/json-ld";
import { REGISTRY_URL, REPO_URL } from "@/lib/site";
import { homeGraph } from "@/seo/graph";
import { metadataFor } from "@/seo/site";
import { AppWall } from "./_showcase/app-wall";
import { Codex, counts } from "./_showcase/codex";
import { SlantBand } from "./_showcase/slant-band";
import { Stage } from "./_showcase/stage";
import { CopyPrompt } from "./_site/copy-prompt";
import { SiteHeader } from "./_site/site-header";
import { CodeBlock } from "./docs/_components/code-block";
import { CHART_TYPES } from "./docs/charts/_catalog";

/*
 * The showcase, laid out as a game's loadout screen: the first screen picks a block and shows it
 * working, then one dial re-cuts the whole page, then the same slabs as an app, the install on a
 * band of the accent, the codex of every part, and a title-screen close.
 */

export const generateMetadata = metadataFor("/");

const rules = [
  {
    title: { en: "Cut, never rounded", zh: "只切角，不倒圆" },
    text: {
      en: "Every block is a slab with an edge cut on one slant. Slabs set side by side nest into each other.",
      zh: "每一块都是斜切块，边缘按同一角度斜切；并排放置时，彼此嵌合。",
    },
  },
  {
    title: { en: "Lifted by outline", zh: "以描边分层" },
    text: {
      en: "No shadows. Thick ink outlines and a quiet second line do the work, and a yellow frame marks focus.",
      zh: "不用阴影。层次由墨黑粗描边和一道暗色副线撑起，焦点由黄色焦点框标出。",
    },
  },
  {
    title: { en: "Moves on purpose", zh: "动效各有其用" },
    text: {
      en: "A fast press and a springing release, a slab that slides, popups that grow and fold. All of it holds still for reduced motion.",
      zh: "按下迅速、松开回弹，斜切块滑动，弹出层展开又收起。系统开启「减少动态效果」时，全部静止。",
    },
  },
];

const install = `pnpm dlx shadcn@latest registry add @zzzui=${REGISTRY_URL}
pnpm dlx shadcn@latest add @zzzui/button @zzzui/tabs @zzzui/hud`;

/** How many charts the gallery holds: the count the first screen quotes. */
const charts = CHART_TYPES.reduce((n, type) => n + type.charts.length, 0);

const frameworks = [
  "Next",
  "Vite",
  "TanStack Start",
  "React Router",
  "Astro",
] as const;

export default async function Home({ params }: LangProps) {
  await enter(params);
  return (
    <div
      data-slant-root
      className="relative min-h-svh overflow-x-clip bg-zero-ground"
    >
      <JsonLd data={homeGraph()} />

      {/* the hatching drifts behind the first screen, and stops where the reading begins */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[min(100svh,64rem)] overflow-hidden [mask-image:linear-gradient(to_bottom,black_60%,transparent)]"
      >
        <div className="absolute inset-y-0 left-0 right-[calc(-1*var(--zero-drift-step))] animate-zero-drift bg-(image:--zero-hatch) motion-reduce:animate-none" />
        {/* the lattice follows the pointer across the first screen, behind everything */}
        <Lattice
          motion="terrain"
          pitch={16}
          bleed
          interactive
          rest={false}
          className="absolute inset-0 size-full opacity-45"
        />
      </div>

      <SiteHeader
        end={
          <Link href={link("/docs")} className={buttonVariants({ size: "sm" })}>
            {pick({ en: "Get started", zh: "快速开始" })}
          </Link>
        }
      />

      <main className="relative">
        {/* the loadout */}
        <section className="mx-auto max-w-[90rem] px-4 pt-10 pb-24 sm:px-8 lg:pt-14">
          <Stage
            lead={
              <div className="grid justify-items-start gap-6">
                <h1 className="tilt origin-left font-black font-zero text-[clamp(3rem,5.2vw,4.5rem)] italic leading-[0.95]">
                  {pick({
                    en: (
                      <>
                        Cut on
                        <br />
                        <span className="text-zero-accent">the slant.</span>
                      </>
                    ),
                    zh: (
                      <>
                        一切
                        <br />
                        <span className="text-zero-accent">皆斜切。</span>
                      </>
                    ),
                  })}
                </h1>
                <p className="font-medium text-zero-md text-zero-text-2 leading-relaxed">
                  {pick({
                    en: "Components that make a site look like a game's menus: slabs cut on one angle, thick ink outlines, one fluorescent accent. For shadcn, on Base UI, dark only.",
                    zh: "一套让网站看起来像游戏菜单的组件：同一角度的斜切块、墨黑粗描边、一种荧光强调色。适用于 shadcn，基于 Base UI，仅暗色。",
                  })}
                </p>
                <div className="flex flex-wrap gap-3">
                  {/* links that look like buttons: they stay links for screen readers */}
                  <Link href={link("/docs")} className={buttonVariants()}>
                    {pick({ en: "Get started", zh: "快速开始" })}
                    <ArrowRightIcon />
                  </Link>
                  <Link
                    href={link("/docs/blocks")}
                    className={buttonVariants({ variant: "secondary" })}
                  >
                    {pick({ en: "All blocks", zh: "全部代码块" })}
                  </Link>
                </div>
                <div className="grid w-full justify-items-start gap-2.5">
                  <p className="font-medium text-zero-sm text-zero-text-2 leading-relaxed">
                    {pick({
                      en: "Or let your agent do it: one prompt sets zzzUI up in Claude Code, Cursor or Codex.",
                      zh: "也可以交给 AI 编程助手：一段提示词，就能在 Claude Code、Cursor 或 Codex 中装好 zzzUI。",
                    })}
                  </p>
                  <CopyPrompt />
                </div>
                <p className="font-bold font-zero text-zero-text-3 text-zero-xs italic">
                  {pick({
                    en: `${counts.components} components · ${counts.blocks} blocks · ${charts} charts · MIT`,
                    zh: `${counts.components} 个组件 · ${counts.blocks} 个代码块 · ${charts} 个图表 · MIT`,
                  })}
                </p>
              </div>
            }
          />
        </section>

        {/* one angle: a black field across the page */}
        <section className="bg-zero-void">
          <div className="mx-auto max-w-[90rem] px-4 py-24 sm:px-8 lg:py-32">
            <SlantBand
              rules={
                <dl className="grid gap-x-10 gap-y-8 border-zero-line border-t-(length:--zero-stroke-thin) pt-10 md:grid-cols-3">
                  {rules.map(({ title, text }) => (
                    <div key={title.en} className="grid content-start gap-2">
                      <dt className="flex items-center gap-2.5 font-black font-zero text-zero-lg italic before:h-[0.9em] before:w-[0.4em] before:-skew-x-(--zero-slant) before:bg-zero-accent">
                        {pick(title)}
                      </dt>
                      <dd className="max-w-sm font-medium text-zero-sm text-zero-text-2 leading-relaxed">
                        {pick(text)}
                      </dd>
                    </div>
                  ))}
                </dl>
              }
            />
          </div>
        </section>

        {/* the same slabs, as an app */}
        <section className="mx-auto grid max-w-[90rem] gap-10 px-4 py-24 sm:px-8 lg:py-32">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <div className="grid max-w-xl gap-4">
              <h2 className="break-keep font-black font-zero text-zero-2xl italic">
                {pick({ en: "Not only for games", zh: "不只用于游戏" })}
              </h2>
              <p className="font-medium text-zero-md text-zero-text-2 leading-relaxed">
                {pick({
                  en: "The same slabs make an ordinary product: a shop, a ledger, a run on its way, a crew, a channel. Every card works; pick a size, filter the ledger, run a command.",
                  zh: "同一套斜切块也能搭建日常应用：商店、账本、配送追踪、团队、频道。每张卡片都可以实际操作：选择尺码、筛选账目、执行命令。",
                })}
              </p>
            </div>
            <Link
              href={link("/examples")}
              className={buttonVariants({ variant: "secondary" })}
            >
              {pick({ en: "Example apps", zh: "示例应用" })}
              <ArrowRightIcon />
            </Link>
          </div>
          <AppWall />
        </section>

        {/* the install, on a field of the accent */}
        <section className="bg-zero-accent text-zero-ink selection:bg-zero-ink selection:text-zero-accent">
          <div className="mx-auto grid max-w-[90rem] items-center gap-10 px-4 py-20 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:py-24">
            <div className="grid justify-items-start gap-5">
              <h2 className="break-keep font-black font-zero text-[clamp(2.25rem,4.5vw,3.5rem)] italic leading-[1.02]">
                {pick({
                  en: "One prompt, or two commands. Then the code is yours.",
                  zh: "一段提示词，或两条命令，代码就归你了。",
                })}
              </h2>
              <p className="max-w-md font-semibold text-zero-md leading-relaxed">
                {pick({
                  en: "shadcn copies each component into your project, to change as you like. Every docs page is Markdown too, so an agent reads the docs before it writes.",
                  zh: "shadcn 把组件逐个复制进你的项目，文件随你修改。每页文档都有 Markdown 版本，AI 编程助手动手前会先读文档。",
                })}
              </p>
              <ul className="flex flex-wrap gap-2">
                {frameworks.map((name) => (
                  <li
                    key={name}
                    className="slab slab-cut-both inline-flex items-center font-black font-zero text-zero-xs italic [--slab-fill:var(--color-zero-accent)] [--slab-h:1.75rem] [--slab-ink:var(--color-zero-ink)] [--slab-o:var(--zero-stroke-thin)] [--slab-px:0.75rem]"
                  >
                    {name}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-x-6 gap-y-2 font-black font-zero text-zero-md italic">
                <Link
                  href={link("/docs")}
                  className="-mx-1.5 inline-flex items-center gap-2 px-1.5 underline decoration-2 underline-offset-4 outline-none hover:no-underline focus-visible:bg-zero-ink focus-visible:text-zero-accent focus-visible:no-underline focus-visible:outline-solid focus-visible:outline-(length:--zero-stroke-thin) focus-visible:outline-zero-focus"
                >
                  {pick({ en: "Getting started", zh: "快速开始" })}
                  <ArrowRightIcon />
                </Link>
                <Link
                  href={link("/docs/frameworks")}
                  className="-mx-1.5 inline-flex items-center gap-2 px-1.5 underline decoration-2 underline-offset-4 outline-none hover:no-underline focus-visible:bg-zero-ink focus-visible:text-zero-accent focus-visible:no-underline focus-visible:outline-solid focus-visible:outline-(length:--zero-stroke-thin) focus-visible:outline-zero-focus"
                >
                  {pick({ en: "Outside Next", zh: "其他框架" })}
                  <ArrowRightIcon />
                </Link>
                <Link
                  href={link("/docs/ai")}
                  className="-mx-1.5 inline-flex items-center gap-2 px-1.5 underline decoration-2 underline-offset-4 outline-none hover:no-underline focus-visible:bg-zero-ink focus-visible:text-zero-accent focus-visible:no-underline focus-visible:outline-solid focus-visible:outline-(length:--zero-stroke-thin) focus-visible:outline-zero-focus"
                >
                  {pick({ en: "AI agents", zh: "AI 编程助手" })}
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>
            <Tabs
              defaultValue="agent"
              className="min-w-0 gap-3 text-zero-text selection:bg-zero-accent selection:text-zero-ink"
            >
              <TabsList
                aria-label={pick({ en: "How to install", zh: "安装方式" })}
              >
                <TabsTab value="agent">
                  {pick({ en: "Your agent", zh: "AI 编程助手" })}
                </TabsTab>
                <TabsTab value="terminal">
                  {pick({ en: "Terminal", zh: "终端" })}
                </TabsTab>
              </TabsList>
              <TabsPanel value="agent">
                <CodeBlock
                  lang="md"
                  title="prompt"
                  className="w-full min-w-0 [&_pre]:max-h-none [&_pre]:whitespace-pre-wrap"
                  code={SETUP_PROMPT}
                />
              </TabsPanel>
              <TabsPanel value="terminal">
                <CodeBlock
                  lang="bash"
                  title="terminal"
                  className="w-full min-w-0"
                  code={install}
                />
              </TabsPanel>
            </Tabs>
          </div>
        </section>

        {/* the codex */}
        <section className="mx-auto grid max-w-[90rem] gap-12 px-4 py-24 sm:px-8 lg:py-32">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <div className="grid max-w-xl gap-4">
              <h2 className="break-keep font-black font-zero text-zero-2xl italic">
                {pick({ en: "Everything in the box", zh: "全套内容" })}
              </h2>
              <p className="font-medium text-zero-md text-zero-text-2 leading-relaxed">
                {pick({
                  en: "General parts, the parts only a game needs (gauges, a hotbar, cut-ins, a reward track), whole blocks, and the foundation under them.",
                  zh: "通用组件、游戏专用组件（数值条、快捷栏、横幅、奖励进度）、整屏的代码块，以及它们共同的地基。",
                })}
              </p>
            </div>
          </div>
          <Codex />
        </section>
      </main>

      <footer className="relative bg-zero-void">
        {/* the close: a title screen's last word */}
        <div className="mx-auto grid max-w-[90rem] gap-10 px-4 pt-24 pb-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <p
            aria-hidden
            className="tilt origin-left font-black font-zero text-[clamp(4rem,11vw,9rem)] uppercase italic leading-[0.85]"
          >
            {pick({
              en: (
                <>
                  Press
                  <br />
                  <span className="text-zero-accent">start.</span>
                </>
              ),
              zh: (
                <>
                  按下
                  <br />
                  <span className="text-zero-accent">开始。</span>
                </>
              ),
            })}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={link("/docs")}
              className={buttonVariants({ size: "lg" })}
            >
              {pick({ en: "Get started", zh: "快速开始" })}
              <ArrowRightIcon />
            </Link>
            <a
              href={REPO_URL}
              className={buttonVariants({ size: "lg", variant: "secondary" })}
            >
              GitHub
            </a>
          </div>
        </div>
        <div className="mx-auto flex max-w-[90rem] flex-wrap items-center justify-between gap-4 border-zero-line border-t-(length:--zero-stroke-thin) px-4 py-8 font-bold font-zero text-zero-sm text-zero-text-3 italic sm:px-8">
          <span>
            zzz<span className="text-zero-accent">UI</span> ·{" "}
            {pick({
              en: "built on shadcn and Base UI",
              zh: "基于 shadcn 与 Base UI 构建",
            })}
          </span>
          <span>{pick({ en: "A catforest project", zh: "猫森出品" })}</span>
          <p className="basis-full font-medium font-zero-text text-zero-xs not-italic">
            {pick({
              en: "Fan-made and unofficial: the name is a tribute to Zenless Zone Zero. zzzUI is not affiliated with HoYoverse or the game, and uses none of its logos, fonts, art or text.",
              zh: "粉丝自制，非官方：名称致敬《绝区零》。zzzUI 与米哈游（HoYoverse）及该游戏无关，未使用其任何标志、字体、美术或文字。",
            })}
          </p>
        </div>
      </footer>
    </div>
  );
}
