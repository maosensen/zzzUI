import Link from "next/link";
import { enter, type LangProps, link, pick } from "@/lib/i18n/server";
import { JsonLd } from "@/lib/seo/json-ld";
import { docGraph } from "@/seo/graph";
import { metadataFor } from "@/seo/site";
import { CodeBlock } from "../_components/code-block";
import {
  DocHeader,
  DocSection,
  type PropRow,
  PropsTable,
  Prose,
} from "../_components/doc";

export const generateMetadata = metadataFor("/docs/hooks");

const cnCode = `import { cn } from "@/lib/zero/cn";

// a text colour passed in keeps the zzzUI font size
cn("font-zero text-zero-md", className);`;

const motionCode = `import { motion } from "motion/react";
import { duration, ease, transition } from "@/lib/zero/motion";

<motion.div
  initial={{ opacity: 0, y: 8 }}
  animate={{ opacity: 1, y: 0 }}
  transition={transition.reveal}
/>`;

const accentCode = `import { useAccent, accentContrast, MIN_CONTRAST } from "@/components/zero/accent-switch";

const [accent, choose] = useAccent({ storageKey: "zero-accent" });
choose("amber"); // writes data-zero-accent on <html> and remembers it
accentContrast("#ffbf3c") >= MIN_CONTRAST; // ink reads on it`;

const scriptCode = `<html lang="en" suppressHydrationWarning>
  <head>
    <AccentScript /> {/* a remembered accent, before the page paints */}
  </head>
  …
</html>`;

const chartCode = `import { chartMotion } from "@/components/zero/chart";

<Bar dataKey="jobs" fill="var(--color-jobs)" {...chartMotion} />`;

export default async function HooksPage({ params }: LangProps) {
  await enter(params);
  const motionRows: PropRow[] = [
    {
      name: "duration",
      type: "Record<string, number>",
      description: pick({
        en: "Seconds: instant, fast, base, slow, loop, glitch, hold, draw. The same values as motion.css's --zero-dur-*.",
        zh: "单位为秒：instant、fast、base、slow、loop、glitch、hold、draw，与 motion.css 中的 --zero-dur-* 取值相同。",
      }),
    },
    {
      name: "ease",
      type: "Record<string, [number, number, number, number]>",
      description: pick({
        en: "Cubic béziers: out (arriving), in (leaving), inOut, spring (past its rest and back).",
        zh: "三次贝塞尔曲线：out（进入）、in（离开）、inOut，以及 spring（越过终点再回弹）。",
      }),
    },
    {
      name: "transition",
      type: "Record<string, Transition>",
      description: pick({
        en: "Named transitions for motion: press, release, slide, reveal, dismiss, roll, float.",
        zh: "供 motion 使用的命名过渡：press、release、slide、reveal、dismiss、roll、float。",
      }),
    },
    {
      name: "pressScale",
      type: "number",
      default: "0.94",
      description: pick({
        en: "How far a pressed slab shrinks; mirrors --zero-press-scale.",
        zh: "斜切块按下时缩小的比例，与 --zero-press-scale 对应。",
      }),
    },
  ];
  const accentRows: PropRow[] = [
    {
      name: "useAccent(options)",
      type: "[Accent, (accent: Accent) => void]",
      description: pick({
        en: "The accent in use and a way to choose one; options: value, defaultValue, onValueChange, target, storageKey (null keeps it for this page view only).",
        zh: "返回当前强调色和切换函数；选项包括 value、defaultValue、onValueChange、target、storageKey（设为 null 时只在当前页面中保留）。",
      }),
    },
    {
      name: "accentContrast(hex)",
      type: "number",
      description: pick({
        en: "The contrast ratio of ink text on a colour.",
        zh: "墨黑文字在该颜色上的对比度。",
      }),
    },
    {
      name: "MIN_CONTRAST",
      type: "number",
      default: "7",
      description: pick({
        en: "The least a colour of your own must reach to be taken as the accent.",
        zh: "自定义颜色用作强调色所需的最低对比度。",
      }),
    },
    {
      name: "AccentScript",
      type: "component",
      description: pick({
        en: "Applies a remembered accent before the page paints; put it in <head>.",
        zh: "在页面绘制之前套用已记住的强调色；置于 <head> 中。",
      }),
    },
  ];

  return (
    <>
      <JsonLd data={docGraph("/docs/hooks")} />
      <DocHeader
        title={pick({ en: "Hooks and helpers", zh: "Hooks 与辅助函数" })}
        lead={pick({
          en: "The JavaScript side of zzzUI's foundation: class merging that knows its tokens, the motion timings every animated component uses, the accent hook and the chart timing.",
          zh: "zzzUI 地基的 JavaScript 部分：能识别 zzzUI 设计 token 的类名合并、所有动画组件共用的动效参数、强调色 hook，以及图表的动画时序。",
        })}
      />
      <DocSection id="cn" title="cn">
        <Prose>
          {pick({
            en: (
              <p>
                Class merging that knows zzzUI's type scale. A host project's
                own <code>cn</code> reads <code>text-zero-md</code> as a text
                colour, so a colour passed in would remove the font size;
                zzzUI's components import this one, which the foundation
                installs.
              </p>
            ),
            zh: (
              <p>
                能识别 zzzUI 字号阶梯的类名合并函数。宿主项目自带的{" "}
                <code>cn</code> 会把 <code>text-zero-md</code>{" "}
                当成文字颜色，传入颜色类时字号就会被去掉；zzzUI
                的组件引入的是这一个，它随地基一起安装。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock code={cnCode} />
      </DocSection>
      <DocSection
        id="motion"
        title={pick({ en: "Motion timings", zh: "动效参数" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                Every animated component takes its timing from here, the
                JavaScript twin of motion.css; nothing picks its own. Use them
                with <code>motion</code> so your own motion moves like zzzUI's.
                Reduced motion is handled by each component.
              </p>
            ),
            zh: (
              <p>
                所有动画组件的时长与缓动都取自这里，它与 motion.css
                一一对应，组件不会自行设定时序。配合 <code>motion</code>{" "}
                使用，自定义动画就能与 zzzUI
                的动效保持一致。「减少动态效果」由各组件自行处理。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock code={motionCode} />
        <PropsTable part="@/lib/zero/motion" rows={motionRows} />
      </DocSection>
      <DocSection id="accent" title={pick({ en: "The accent", zh: "强调色" })}>
        <Prose>
          {pick({
            en: (
              <p>
                The hook behind{" "}
                <Link href={link("/docs/accent-switch")}>Accent switch</Link>{" "}
                and{" "}
                <Link href={link("/docs/accent-picker")}>Accent picker</Link>,
                for a control of your own. It writes{" "}
                <code>data-zero-accent</code>, remembers only a choice someone
                made, and refuses a colour too dark for ink text.
              </p>
            ),
            zh: (
              <p>
                <Link href={link("/docs/accent-switch")}>Accent switch</Link> 和{" "}
                <Link href={link("/docs/accent-picker")}>Accent picker</Link>{" "}
                背后的 hook，可用于构建自定义控件。它会写入{" "}
                <code>data-zero-accent</code>
                ，只记住用户主动做出的选择，并拒绝过暗、无法承载墨黑文字的颜色。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock code={accentCode} />
        <CodeBlock code={scriptCode} title="layout.tsx" />
        <PropsTable part="@/components/zero/accent-switch" rows={accentRows} />
      </DocSection>
      <DocSection
        id="chart"
        title={pick({ en: "Chart timing", zh: "图表时序" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                Spread <code>chartMotion</code> on each Recharts series and its
                marks grow on zzzUI's timing when the chart first comes into
                view; under reduced motion they are drawn at once. See{" "}
                <Link href={link("/docs/chart")}>Chart</Link>.
              </p>
            ),
            zh: (
              <p>
                在每个 Recharts 数据系列上展开 <code>chartMotion</code>
                ，图表首次进入视口时，数据标记就会按 zzzUI
                的时序增长；开启「减少动态效果」时直接绘制完成。详见{" "}
                <Link href={link("/docs/chart")}>Chart</Link>。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock code={chartCode} />
      </DocSection>
    </>
  );
}
