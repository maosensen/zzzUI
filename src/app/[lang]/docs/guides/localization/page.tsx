import Link from "next/link";
import { enter, type LangProps, link, pick } from "@/lib/i18n/server";
import { JsonLd } from "@/lib/seo/json-ld";
import { guideGraph } from "@/seo/graph";
import { metadataFor } from "@/seo/site";
import { CodeBlock } from "../../_components/code-block";
import { Demo } from "../../_components/demo";
import { DocHeader, DocSection, Prose } from "../../_components/doc";
import LocalizationCompass from "../../_demos/localization-compass";

export const generateMetadata = metadataFor("/docs/guides/localization");

type Words = {
  component: string;
  prop: string;
  says: { en: string; zh: string };
  english: string;
};

/** What the components say by themselves, through a prop of their own. */
const own: Words[] = [
  {
    component: "DialogContent, SheetContent",
    prop: "closeLabel",
    says: { en: "The corner close button", zh: "角落的关闭按钮" },
    english: `"Close"`,
  },
  {
    component: "ToastProvider, Toaster",
    prop: "closeLabel",
    says: { en: "Each toast's close button", zh: "每条 toast 的关闭按钮" },
    english: `"Close"`,
  },
  {
    component: "ComboboxInput",
    prop: "labels",
    says: {
      en: "The clear button, the arrow that opens the list",
      zh: "清空按钮，以及展开列表的箭头",
    },
    english: `{ clear: "Clear", show: "Show suggestions" }`,
  },
  {
    component: "ComboboxChip",
    prop: "removeLabel",
    says: { en: "A chip's remove button", zh: "标签上的移除按钮" },
    english: `"Remove"`,
  },
  {
    component: "CodeBlockCopyButton",
    prop: "labels",
    says: {
      en: "The button before and after copying; the second is announced",
      zh: "复制前后的按钮名称；复制后的名称会被读出",
    },
    english: `{ copy: "Copy", copied: "Copied" }`,
  },
  {
    component: "Stat",
    prop: "labels",
    says: {
      en: "The change from what you have, in words",
      zh: "与当前数值的差异，以文字读出",
    },
    english: `statLabels: "same as now", "2 kg less than now, better"`,
  },
  {
    component: "Compass",
    prop: "labels",
    says: {
      en: "The points on the strip, their names, the sentence read out",
      zh: "刻度条上的方位、方位的全称，以及读出的整句",
    },
    english: `compassLabels: N, NE…, "Facing north-east, 45 degrees."`,
  },
  {
    component: "Slider",
    prop: "labels",
    says: {
      en: "A range's two thumbs, from its aria-label",
      zh: "范围 Slider 的两个滑块，名称基于 aria-label 生成",
    },
    english: `sliderLabels: "Shift, from", "Shift, to"`,
  },
  {
    component: "AccentSwitch, AccentPicker",
    prop: "labels, aria-label",
    says: {
      en: "The presets' names; the picker's title, field and notes; the group's name",
      zh: "各预设的名称；取色器的标题、输入框与提示；整组的名称",
    },
    english: `accentLabels: "Lime"…, "Accent", "Your own"; "Accent colour"`,
  },
  {
    component: "RewardTier",
    prop: "labels",
    says: {
      en: "The tier read out, its button, its claimed mark, what a locked tier takes",
      zh: "读出的档位信息、领取按钮、已领取标记，以及未解锁档位的条件",
    },
    english: `rewardTierLabels: "Level 5, ready to claim.", "Claim", "Claimed", "Reach level 5"`,
  },
  {
    component: "Objective",
    prop: "labels",
    says: {
      en: "What is heard before the title, by state",
      zh: "标题前读出的状态",
    },
    english: `objectiveLabels: "To do: ", "Current: ", "Done: ", "Failed: "`,
  },
  {
    component: "PostCardCover",
    prop: "viewsLabel",
    says: { en: "The view count", zh: "浏览次数" },
    english: `(views) => \`Seen \${views} times\``,
  },
  {
    component: "ProfileChip",
    prop: "label",
    says: {
      en: "The whole chip, in one sentence",
      zh: "整个资料条，合成一句话读出",
    },
    english: `"Rook, level 12, 340 of 500 experience"`,
  },
  {
    component: "InputOTP",
    prop: "label",
    says: { en: "Each drawn cell", zh: "每个输入格" },
    english: `"Character 1 of 6"`,
  },
  {
    component: "CarouselDots",
    prop: "label",
    says: { en: "Each pip", zh: "每个圆点" },
    english: `"Slide 1 of 5"`,
  },
  {
    component: "PaginationEllipsis, BreadcrumbEllipsis",
    prop: "label",
    says: { en: "The pages left out", zh: "被省略的页面" },
    english: `"More pages", "More"`,
  },
  {
    component: "Sidebar",
    prop: "label",
    says: {
      en: "The hidden title of the sheet it becomes on a phone",
      zh: "在手机上变为 Sheet 时的隐藏标题",
    },
    english: `"Sidebar"`,
  },
  {
    component: "MessageScrollerButton",
    prop: "label",
    says: {
      en: "The arrow back to the newest turn (or the first)",
      zh: "返回最新一条（或第一条）消息的箭头",
    },
    english: `"Scroll to the newest", "Scroll to the start"`,
  },
  {
    component: "Sparkline",
    prop: "label",
    says: { en: "The line, read out", zh: "读出的折线概况" },
    english: `"Trend over 7 points: from 3 to 9, peak 12"`,
  },
  {
    component: "CommandDialog",
    prop: "title",
    says: { en: "The dialog's name", zh: "对话框的名称" },
    english: `"Command palette"`,
  },
  {
    component: "Calendar",
    prop: "locale, labels",
    says: {
      en: "DayPicker's own: month and day names, every label",
      zh: "DayPicker 自身的月份名、星期名与各处标签",
    },
    english: "en-US",
  },
];

/** Words already reachable through an attribute or children. */
const passed: Words[] = [
  {
    component: "Pagination, Breadcrumb",
    prop: "aria-label",
    says: { en: "The navigation landmark", zh: "导航地标" },
    english: `"pagination", "breadcrumb"`,
  },
  {
    component: "PaginationPrevious, PaginationNext",
    prop: "children, aria-label",
    says: {
      en: "The word beside the chevron, the link's name",
      zh: "箭头旁的文字，以及链接的名称",
    },
    english: `"Previous", "Next"; "Go to previous page", "Go to next page"`,
  },
  {
    component: "CarouselPrevious, CarouselNext",
    prop: "aria-label",
    says: { en: "The two buttons", zh: "两个翻页按钮" },
    english: `"Previous slide", "Next slide"`,
  },
  {
    component: "SidebarTrigger",
    prop: "aria-label",
    says: { en: "The toggle button", zh: "切换按钮" },
    english: `"Toggle sidebar"`,
  },
  {
    component: "Spinner",
    prop: "aria-label",
    says: { en: "Its status", zh: "加载状态" },
    english: `"Loading"`,
  },
  {
    component: "HoldButton",
    prop: "aria-description",
    says: { en: "How to use it", zh: "操作方式" },
    english: `"Press and hold", "Press and hold, or hold Q"`,
  },
  {
    component: "TickerLive",
    prop: "children",
    says: { en: "The live mark", zh: "实时标记" },
    english: `"Live"`,
  },
  {
    component: "DialogueNext",
    prop: "children",
    says: { en: "The button under a line", zh: "台词下方的按钮" },
    english: `"Continue"`,
  },
];

function WordsTable({ name, rows }: { name: string; rows: Words[] }) {
  return (
    // scrolls sideways on a phone, so it can be reached and scrolled from the keyboard
    <section
      aria-label={name}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region must be reachable from the keyboard
      tabIndex={0}
      className="overflow-x-auto rounded-zero-box border-(length:--zero-stroke-thin) border-zero-line outline-none focus-visible:outline-solid focus-visible:outline-(length:--zero-stroke-thin) focus-visible:outline-zero-focus focus-visible:-outline-offset-2"
    >
      <table className="w-full min-w-[44rem] border-collapse text-start text-zero-sm">
        <thead className="bg-zero-void font-bold font-zero text-zero-text-3 text-zero-xs uppercase italic tracking-[0.08em]">
          <tr>
            <th className="px-4 py-2.5">
              {pick({ en: "Component", zh: "组件" })}
            </th>
            <th className="px-4 py-2.5">{pick({ en: "Prop", zh: "属性" })}</th>
            <th className="px-4 py-2.5">
              {pick({ en: "What it says", zh: "对应的文字" })}
            </th>
            <th className="px-4 py-2.5">
              {pick({ en: "English default", zh: "英文默认值" })}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={`${row.component} ${row.prop}`}
              className="border-zero-line border-t-(length:--zero-stroke-thin) align-top"
            >
              <td className="px-4 py-3 font-bold font-zero text-zero-text italic">
                {row.component}
              </td>
              <td className="px-4 py-3 font-bold font-mono text-zero-accent">
                {row.prop}
              </td>
              <td className="px-4 py-3 font-medium text-zero-text-2">
                {pick(row.says)}
              </td>
              <td className="px-4 py-3 font-mono text-zero-text-2">
                {row.english}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

const numbers = `import { Stat } from "@/components/zero/stats";

<Stat
  label="载重"
  value={5}
  compare={7}
  better="lower"
  unit=" kg"
  format={(n) => n.toLocaleString("zh-CN")}
  labels={{
    same: "与当前相同",
    // amount arrives written out with its unit: "2 kg"
    diff: (amount, more, better) =>
      \`比当前\${more ? "多" : "少"} \${amount}，\${better ? "更好" : "更差"}\`,
  }}
/>`;

const client = `"use client";

import { AccentPicker } from "@/components/zero/accent-picker";
import type { AccentLabelsInput } from "@/components/zero/accent-switch";
import { Slider } from "@/components/zero/slider";

const accent: AccentLabelsInput = {
  names: { lime: "青柠", amber: "琥珀", mono: "单色" },
  trigger: (label, name) => \`\${label}：\${name}\`,
  title: "强调色",
  own: "自定义",
  pick: "选取颜色",
  hint: (min) => \`墨黑文字在其上的对比度须不低于 \${min} : 1。\`,
  invalid: "请输入六位十六进制色值，如 #ff8a5c。",
  reads: (ratio) => \`墨黑文字在其上的对比度为 \${ratio} : 1。\`,
  tooDark: (ratio, min) =>
    \`颜色过深：墨黑文字的对比度仅 \${ratio} : 1，至少需要 \${min} : 1。\`,
};

export function ShiftSettings() {
  return (
    <>
      <AccentPicker aria-label="强调色" labels={accent} />
      <Slider
        defaultValue={[20, 23]}
        min={0}
        max={24}
        aria-label="夜班时段"
        labels={{
          thumb: (label, index) => \`\${label}，\${index === 0 ? "开始" : "结束"}\`,
        }}
      />
    </>
  );
}`;

const dialog = `<Dialog>
  <DialogTrigger render={<Button />}>查看委托</DialogTrigger>
  <DialogContent closeLabel="关闭">…</DialogContent>
</Dialog>`;

const landmarks = `<Pagination aria-label="分页">
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="?page=2" aria-label="上一页">
        上一页
      </PaginationPrevious>
    </PaginationItem>
    <PaginationItem>
      <PaginationEllipsis label="更多页" />
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="?page=4" aria-label="下一页">
        下一页
      </PaginationNext>
    </PaginationItem>
  </PaginationContent>
</Pagination>

<Breadcrumb aria-label="面包屑导航">…</Breadcrumb>`;

const fontShell = `import { Noto_Sans_SC } from "next/font/google";

const notoSansSC = Noto_Sans_SC({
  variable: "--font-noto-sc",
  weight: ["500", "700", "900"],
  preload: false,
  display: "swap",
});

// on <html>, for the Chinese pages only
<html lang={lang} className={cn(lang === "zh-CN" && notoSansSC.variable)}>`;

const fontCss = `:root:lang(zh-CN) {
  --font-zero:
    var(--font-montserrat), var(--font-noto-sc), ui-sans-serif, system-ui,
    sans-serif;
  --font-zero-text:
    var(--font-outfit), var(--font-noto-sc), ui-sans-serif, system-ui,
    sans-serif;
}`;

export default async function LocalizationGuide({ params }: LangProps) {
  await enter(params);
  return (
    <>
      <JsonLd data={guideGraph("/docs/guides/localization", "2026-11-04")} />
      <DocHeader
        title={pick({
          en: "Put zzzUI's components in another language",
          zh: "将 zzzUI 组件本地化为其他语言",
        })}
        lead={pick({
          en: "Most of what a zzzUI screen says is yours, passed in as children. A few components also say something by themselves: a close button's name, a stat's change read out, the compass's points. Each of those has an English default and a prop that replaces it.",
          zh: "zzzUI 界面上的文字大多由你通过 children 传入。另有少数组件自带文字，例如关闭按钮的名称、读屏软件读出的数值变化、罗盘上的方位。这些文字都有英文默认值，也都可以通过属性替换。",
        })}
      />

      <DocSection
        id="props"
        title={pick({ en: "label and labels", zh: "label 与 labels" })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  A component that says one thing takes <code>label</code>, or a
                  prop named for what it labels: <code>closeLabel</code>,{" "}
                  <code>removeLabel</code>, <code>viewsLabel</code>. One that
                  says several things takes <code>labels</code>: any part of a
                  type whose English default is exported (
                  <code>statLabels</code>, <code>compassLabels</code>,{" "}
                  <code>sliderLabels</code>, <code>accentLabels</code>,{" "}
                  <code>rewardTierLabels</code>, <code>objectiveLabels</code>
                  ). Pass only the keys you change; the rest stay English.
                  Nothing changes until you pass them.
                </p>
                <p>
                  They are props, not a provider. Several of the components that
                  write text are server components (Stat, Compass, Objective,
                  RewardTier…), and a context would turn them into client
                  components. In an app with many screens, keep the strings in
                  one module and pass them where each component is used.
                </p>
              </>
            ),
            zh: (
              <>
                <p>
                  只有一处文字的组件接收 <code>label</code>
                  ，或接收按用途命名的属性：<code>closeLabel</code>、
                  <code>removeLabel</code>、<code>viewsLabel</code>
                  。有多处文字的组件接收 <code>labels</code>
                  ，它的类型对应一份导出的英文默认值（<code>statLabels</code>、
                  <code>compassLabels</code>、<code>sliderLabels</code>、
                  <code>accentLabels</code>、<code>rewardTierLabels</code>、
                  <code>objectiveLabels</code>
                  ），可以只传入需要修改的键，其余保持英文。不传入时，输出与原来完全相同。
                </p>
                <p>
                  这些都是属性，而不是
                  provider。自带文字的组件中有不少是服务端组件（Stat、Compass、Objective、RewardTier
                  等），用 context
                  传递会迫使它们变成客户端组件。界面较多的应用可以把文案集中在一个模块里，在使用各组件的地方传入。
                </p>
              </>
            ),
          })}
        </Prose>
        <WordsTable
          name={pick({
            en: "What the components say by themselves",
            zh: "组件自带的文字",
          })}
          rows={own}
        />
        <Prose>
          {pick({
            en: (
              <p>
                Words a component already takes through <code>children</code>,{" "}
                <code>aria-label</code> or <code>aria-description</code> have no
                prop of their own: pass the attribute.
              </p>
            ),
            zh: (
              <p>
                组件已经通过 <code>children</code>、<code>aria-label</code> 或{" "}
                <code>aria-description</code>{" "}
                接收的文字，没有另设属性，直接传入对应的值即可。
              </p>
            ),
          })}
        </Prose>
        <WordsTable
          name={pick({
            en: "Words passed as children or attributes",
            zh: "通过 children 或属性传入的文字",
          })}
          rows={passed}
        />
      </DocSection>

      <DocSection
        id="numbers"
        title={pick({ en: "Sentences with numbers", zh: "含数字的句子" })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  Where the words carry a number, the prop is a function: the
                  component hands over the numbers, and your language puts them
                  where it needs them, with the plural or the measure word it
                  takes. Stat's <code>diff</code> gets the amount already
                  written with its unit (<code>"2 kg"</code>), whether it is
                  more, and whether that is better. Slider's <code>thumb</code>{" "}
                  gets the slider's name and which end the thumb holds (0 is the
                  lower). Compass's <code>turn</code> gets the degrees and the
                  side.
                </p>
                <p>
                  The numbers themselves are written in en-US unless you say
                  otherwise: Stat takes <code>format</code>,{" "}
                  <Link href={link("/docs/counter")}>Counter</Link> takes{" "}
                  <code>locale</code> (fixed, so the server and the browser
                  write the same thing), Calendar takes DayPicker's{" "}
                  <code>locale</code>. PostCardCover always groups its count the
                  en-US way (1,204).
                </p>
              </>
            ),
            zh: (
              <>
                <p>
                  文字里带数字时，属性是一个函数：组件传入数字，由你按目标语言的语序放到合适的位置，并配上该语言需要的单复数或量词。Stat
                  的 <code>diff</code> 接收已带单位的差值（
                  <code>"2 kg"</code>
                  ）、是增是减，以及是否更好；Slider 的 <code>thumb</code>{" "}
                  接收滑块的名称和该滑块所在的一端（0 为下限）；Compass 的{" "}
                  <code>turn</code> 接收角度和左右方向。
                </p>
                <p>
                  数字本身默认按 en-US 格式书写，需要时另行指定：Stat 接收{" "}
                  <code>format</code>，
                  <Link href={link("/docs/counter")}>Counter</Link> 接收{" "}
                  <code>locale</code>
                  （固定取值，保证服务端与浏览器输出一致），Calendar 接收
                  DayPicker 的 <code>locale</code>。PostCardCover
                  的浏览次数始终按 en-US 习惯添加千位分隔符（1,204）。
                </p>
              </>
            ),
          })}
        </Prose>
        <CodeBlock code={numbers} />
        <Prose>
          {pick({
            en: (
              <p>
                A function cannot be passed from a server component into a
                client one. Slider, AccentPicker, AccentSwitch, InputOTP and
                CarouselDots are client components, so build their{" "}
                <code>labels</code> or <code>label</code> in a client component
                of your own (a file that starts with <code>"use client"</code>),
                as this site does for the accent picker in its header. Stat,
                Compass, Objective, RewardTier, PostCardCover and ProfileChip
                are not client components and take functions from a server
                component too.
              </p>
            ),
            zh: (
              <p>
                函数无法从服务端组件传给客户端组件。Slider、AccentPicker、AccentSwitch、InputOTP
                和 CarouselDots 都是客户端组件，它们的 <code>labels</code> 或{" "}
                <code>label</code> 需要在你自己的客户端组件里（以{" "}
                <code>"use client"</code>{" "}
                开头的文件）构造，本站页头的强调色取色器就是这样做的。Stat、Compass、Objective、RewardTier、PostCardCover
                和 ProfileChip
                不是客户端组件，在服务端组件中也可以直接传入函数。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock code={client} />
      </DocSection>

      <DocSection
        id="example"
        title={pick({ en: "A worked example", zh: "完整示例" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                The compass in Chinese: the points on the strip are drawn from{" "}
                <code>labels.points</code>, and the sentence a screen reader
                hears is built from the rest. Turn it with the slider.
              </p>
            ),
            zh: (
              <p>
                中文罗盘：刻度条上的方位取自 <code>labels.points</code>
                ，读屏软件读出的句子由其余几项拼成。拖动滑块即可转向。
              </p>
            ),
          })}
        </Prose>
        <Demo
          file="localization-compass"
          title={pick({ en: "Compass in Chinese", zh: "中文罗盘" })}
        >
          <LocalizationCompass />
        </Demo>
        <Prose>
          {pick({
            en: (
              <p>
                A dialog's close button takes one string, so it is a plain prop:
              </p>
            ),
            zh: <p>对话框的关闭按钮只有一处文字，直接传入字符串即可：</p>,
          })}
        </Prose>
        <CodeBlock code={dialog} />
      </DocSection>

      <DocSection
        id="landmarks"
        title={pick({ en: "Names for landmarks", zh: "导航地标的名称" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                Pagination and Breadcrumb are <code>&lt;nav&gt;</code> landmarks
                named "pagination" and "breadcrumb", and screen readers list a
                page's landmarks by those names. Name them with{" "}
                <code>aria-label</code>. Pagination's previous and next links
                carry an English <code>aria-label</code> that takes the place of
                their visible word, so pass both the word and the label.
              </p>
            ),
            zh: (
              <p>
                Pagination 与 Breadcrumb 都是 <code>&lt;nav&gt;</code>{" "}
                地标，名称分别为「pagination」和「breadcrumb」，读屏软件按这些名称列出页面中的地标。请用{" "}
                <code>aria-label</code> 为它们命名。Pagination
                的上一页、下一页链接带有英文的 <code>aria-label</code>
                ，它会取代链接上可见的文字，因此文字和 <code>aria-label</code>{" "}
                都要传入。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock code={landmarks} />
      </DocSection>

      <DocSection
        id="english"
        title={pick({ en: "What stays English", zh: "保持英文的部分" })}
      >
        <Prose>
          {pick({
            en: (
              <ul>
                <li>
                  Component, part and prop names, the keys of{" "}
                  <code>labels</code>, <code>data-*</code> attributes, classes
                  and tokens: they are code.
                </li>
                <li>
                  Blocks. A block is a whole screen with its text written in,
                  copied into your project to be edited; translate it there.
                </li>
                <li>
                  The example apps, and the demos on these pages other than this
                  guide's.
                </li>
              </ul>
            ),
            zh: (
              <ul>
                <li>
                  组件名、部件名、属性名、<code>labels</code> 的键、
                  <code>data-*</code> 属性、类名与设计 token：它们都属于代码。
                </li>
                <li>
                  代码块。代码块是写好了文字的整屏界面，复制到项目中供你修改，请在复制后的文件里翻译。
                </li>
                <li>示例应用和文档中的示例（本指南的示例除外）。</li>
              </ul>
            ),
          })}
        </Prose>
      </DocSection>

      <DocSection
        id="fonts"
        title={pick({ en: "Fonts for CJK text", zh: "中日韩文字的字体" })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  zzzUI's two faces, Montserrat and Outfit, have no CJK glyphs,
                  and the systems' own CJK faces stop short of the black weight
                  (900) the display face is set in. This site loads Noto Sans SC
                  for its Chinese pages only: through <code>next/font</code>,
                  which serves Google's unicode-range slices, so a page
                  downloads only the slices holding its characters; in the
                  weights 500, 700 and 900; put on <code>&lt;html&gt;</code>{" "}
                  only when the page is Chinese.
                </p>
                <p>
                  A rule for <code>:lang(zh-CN)</code> then appends it after the
                  Latin faces in <code>--font-zero</code> and{" "}
                  <code>--font-zero-text</code>, so Latin letters keep zzzUI's
                  faces and the rest falls through to Noto Sans SC. The
                  registry's foundation is unchanged; do the same in your app,
                  with the face for your language.
                </p>
              </>
            ),
            zh: (
              <>
                <p>
                  zzzUI 的两款字体 Montserrat 与 Outfit
                  都不含中日韩字形，系统自带的中日韩字体又缺少展示字体所用的最粗字重（900）。本站只为中文页面加载
                  Noto Sans SC：通过 <code>next/font</code> 引入，由 Google 按
                  unicode-range 切片提供，页面只下载包含所用字符的切片；字重为
                  500、700 与 900；仅在页面为中文时添加到{" "}
                  <code>&lt;html&gt;</code> 上。
                </p>
                <p>
                  随后，一条 <code>:lang(zh-CN)</code> 规则把它追加到{" "}
                  <code>--font-zero</code> 与 <code>--font-zero-text</code>{" "}
                  中拉丁字体的后面：拉丁字母仍用 zzzUI 的字体，其余字符回退到
                  Noto Sans SC。registry
                  中的地基不受影响；你的应用可以照此处理，换成所用语言的字体。
                </p>
              </>
            ),
          })}
        </Prose>
        <CodeBlock code={fontShell} />
        <CodeBlock code={fontCss} lang="css" />
      </DocSection>
    </>
  );
}
