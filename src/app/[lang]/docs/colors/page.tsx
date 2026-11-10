import Link from "next/link";
import { enter, type LangProps, link, pick } from "@/lib/i18n/server";
import { JsonLd } from "@/lib/seo/json-ld";
import { docGraph } from "@/seo/graph";
import { metadataFor } from "@/seo/site";
import { CodeBlock } from "../_components/code-block";
import { DocHeader, DocSection, Prose } from "../_components/doc";

export const generateMetadata = metadataFor("/docs/colors");

/*
 * Every value and ratio here is the one tokens.css states; nothing is computed on this page. The
 * swatches are painted with the tokens themselves (literal classes, so Tailwind sees them), which
 * is why the accent ones follow the accent picked in the site's header.
 */

type Swatch = {
  /** The token's own name, after --zero- / --color-zero-. */
  name: string;
  /** The literal utility that paints the swatch. */
  paint: string;
  hex: string;
  role: { en: string; zh: string };
  note?: { en: string; zh: string };
};

const grounds: Swatch[] = [
  {
    name: "void",
    paint: "bg-zero-void",
    hex: "#000000",
    role: { en: "Bars, the darkest wells.", zh: "横条与最深的凹槽。" },
  },
  {
    name: "ink",
    paint: "bg-zero-ink",
    hex: "#0a0a0a",
    role: {
      en: "Outlines, and text on the accent.",
      zh: "描边，以及强调色上的文字。",
    },
  },
  {
    name: "ground",
    paint: "bg-zero-ground",
    hex: "#151515",
    role: { en: "The page.", zh: "页面本身。" },
  },
  {
    name: "surface",
    paint: "bg-zero-surface",
    hex: "#1f1f1f",
    role: { en: "Panels, cards.", zh: "面板与卡片。" },
  },
  {
    name: "raised",
    paint: "bg-zero-raised",
    hex: "#2a2a2a",
    role: {
      en: "Things on panels: rows, quiet buttons.",
      zh: "面板上的元素：列表行、次要按钮。",
    },
  },
  {
    name: "lifted",
    paint: "bg-zero-lifted",
    hex: "#363636",
    role: { en: "Hover on raised.", zh: "浮起色元素的悬停状态。" },
  },
  {
    name: "line",
    paint: "bg-zero-line",
    hex: "#343434",
    role: {
      en: "Dividers and quiet outlines on the ground.",
      zh: "底色上的分隔线与暗灰色描边。",
    },
  },
];

const texts: Swatch[] = [
  {
    name: "text",
    paint: "text-zero-text",
    hex: "#f5f5f0",
    role: { en: "What is read first.", zh: "最先读到的文字。" },
    note: { en: "16.7 : 1 on ground", zh: "底色上 16.7 : 1" },
  },
  {
    name: "text-2",
    paint: "text-zero-text-2",
    hex: "#a6a6a6",
    role: {
      en: "Descriptions and running text.",
      zh: "说明文字与正文。",
    },
    note: {
      en: "7.5 : 1 on ground, 6.8 : 1 on surface",
      zh: "底色上 7.5 : 1，面板色上 6.8 : 1",
    },
  },
  {
    name: "text-3",
    paint: "text-zero-text-3",
    hex: "#8c8c8c",
    role: {
      en: "Quiet: labels, times, incidental text.",
      zh: "较暗的文字：标签、时间与附带信息。",
    },
    note: {
      en: "5.4 : 1 on ground, 4.9 : 1 on surface (WCAG AA for small text)",
      zh: "底色上 5.4 : 1，面板色上 4.9 : 1（满足小字号的 WCAG AA）",
    },
  },
];

const accents: Swatch[] = [
  {
    name: "accent",
    paint: "bg-zero-accent",
    hex: "#cde31c",
    role: {
      en: "The one bright colour: primary buttons, the selected tab.",
      zh: "唯一的亮色：主按钮、选中的标签页。",
    },
    note: {
      en: "Lime's value, 13.8 : 1 against ink; the swatch follows the preset in use.",
      zh: "lime 的值，与墨黑的对比度为 13.8 : 1；色块随当前预设变化。",
    },
  },
  {
    name: "accent-hi",
    paint: "bg-zero-accent-hi",
    hex: "#def44a",
    role: { en: "Hover.", zh: "悬停。" },
    note: {
      en: "Lime's own shade; other presets mix it from the accent.",
      zh: "lime 专门调校的色值；其他预设由强调色混合得出。",
    },
  },
  {
    name: "accent-lo",
    paint: "bg-zero-accent-lo",
    hex: "#a8bd0c",
    role: { en: "Pressed.", zh: "按下。" },
    note: {
      en: "Lime's own shade; other presets mix it from the accent.",
      zh: "lime 专门调校的色值；其他预设由强调色混合得出。",
    },
  },
  {
    name: "focus",
    paint: "bg-zero-focus",
    hex: "#f2e74b",
    role: {
      en: "The selection frame: focus, the chosen row.",
      zh: "焦点框：获得焦点的元素、选中的行。",
    },
    note: {
      en: "1.1 : 1 against the accent, so a frame always has an ink gap inside it.",
      zh: "与强调色的对比度仅 1.1 : 1，因此焦点框内侧总留有一道墨黑间隙。",
    },
  },
];

const dangers: Swatch[] = [
  {
    name: "danger",
    paint: "bg-zero-danger",
    hex: "#f2543a",
    role: {
      en: "Destructive actions, errors, invalid fields.",
      zh: "破坏性操作、错误与校验未通过的字段。",
    },
    note: {
      en: "5.3 : 1 on ground, 4.8 : 1 on surface; ink on it 5.8 : 1",
      zh: "底色上 5.3 : 1，面板色上 4.8 : 1；其上的墨黑文字 5.8 : 1",
    },
  },
  {
    name: "danger-hi",
    paint: "bg-zero-danger-hi",
    hex: "#ff6a4f",
    role: {
      en: "Hover, and focus on a field that is invalid.",
      zh: "悬停，以及校验未通过的字段获得焦点时。",
    },
  },
];

const rarities: Swatch[] = [
  {
    name: "rarity-common",
    paint: "bg-zero-rarity-common",
    hex: "#a6a6a6",
    role: { en: "Common.", zh: "普通。" },
  },
  {
    name: "rarity-uncommon",
    paint: "bg-zero-rarity-uncommon",
    hex: "#4fcf6a",
    role: { en: "Uncommon.", zh: "优秀。" },
  },
  {
    name: "rarity-rare",
    paint: "bg-zero-rarity-rare",
    hex: "#4a9eff",
    role: { en: "Rare.", zh: "稀有。" },
  },
  {
    name: "rarity-epic",
    paint: "bg-zero-rarity-epic",
    hex: "#b67cff",
    role: { en: "Epic.", zh: "史诗。" },
  },
  {
    name: "rarity-legendary",
    paint: "bg-zero-rarity-legendary",
    hex: "#ff9b2f",
    role: { en: "Legendary.", zh: "传说。" },
  },
];

/** The four presets with their raw values, as tokens.css declares them. */
const presets = [
  { name: "lime", hex: "#cde31c", nearTier: false },
  { name: "amber", hex: "#ffbf3c", nearTier: true },
  { name: "mono", hex: "#e8ecef", nearTier: false },
  { name: "yellow", hex: "#ffdc43", nearTier: true },
] as const;

const twoNames = `/* your stylesheet, as the foundation writes it */
:root {
  --zero-ground: #151515;
}

@theme inline {
  --color-zero-ground: var(--zero-ground);
}

/* bg-zero-ground paints the page; set --zero-ground to change it */`;

const custom = `<html
  lang="en"
  data-zero-accent="custom"
  style={{ "--zero-accent": "#7fe0ff", "--color-zero-accent": "#7fe0ff" } as React.CSSProperties}
>
  …
</html>`;

const hatch = `<div className="bg-zero-surface bg-(image:--zero-hatch)">…</div>

<span className="slab inline-flex items-center [--slab-h:var(--height-zero-md)] [--slab-hatch:var(--zero-hatch)]">
  Night shift
</span>`;

function Swatches({ swatches }: { swatches: Swatch[] }) {
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(11.5rem,1fr))] gap-3">
      {swatches.map((swatch) => {
        const isText = swatch.paint.startsWith("text-");
        return (
          <li
            key={swatch.name}
            className="grid content-start overflow-hidden rounded-zero-box border-(length:--zero-stroke-thin) border-zero-line bg-zero-void"
          >
            {isText ? (
              <div
                aria-hidden
                className={`grid h-20 grid-cols-2 border-zero-line border-b-(length:--zero-stroke-thin) font-black font-zero text-zero-xl italic ${swatch.paint}`}
              >
                <span className="grid place-items-center bg-zero-ground">
                  Aa
                </span>
                <span className="grid place-items-center bg-zero-surface">
                  Aa
                </span>
              </div>
            ) : (
              <div
                aria-hidden
                className={`h-20 border-zero-line border-b-(length:--zero-stroke-thin) ${swatch.paint}`}
              />
            )}
            <div className="grid gap-1.5 p-3">
              <span className="font-black font-zero text-zero-md italic">
                {swatch.name}
              </span>
              <span className="font-medium font-zero-text text-zero-sm text-zero-text-2">
                {pick(swatch.role)}
              </span>
              <span className="grid gap-0.5 font-mono text-[0.7rem] text-zero-text-3">
                <span>{swatch.paint}</span>
                <span>--zero-{swatch.name}</span>
                <span>{swatch.hex}</span>
              </span>
              {swatch.note ? (
                <span className="font-medium font-zero-text text-zero-text-3 text-zero-xs">
                  {pick(swatch.note)}
                </span>
              ) : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default async function ColorsPage({ params }: LangProps) {
  await enter(params);
  return (
    <>
      <JsonLd data={docGraph("/docs/colors")} />
      <DocHeader
        title={pick({ en: "Colours", zh: "颜色" })}
        lead={pick({
          en: "zzzUI's colours are a short list of tokens: charcoal grounds and surfaces that climb in small steps, three greys for text, one bright accent with four presets, a yellow for focus, a red for danger and five rarity tiers. There is one set, dark, and no light counterpart.",
          zh: "zzzUI 的颜色由一份简短的设计 token 清单构成：逐级略微变亮的炭灰底色与面板色、三档文字灰、一种可在四个预设之间切换的强调色、表示焦点的黄色、表示危险的红色，以及五档稀有度。颜色只有一套暗色，没有对应的亮色版本。",
        })}
      />

      <DocSection
        id="names"
        title={pick({
          en: "Two names for each colour",
          zh: "每种颜色的两个名称",
        })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  Installing any component writes the foundation into your
                  stylesheet, and every colour arrives under two names: its
                  value on <code>:root</code> as <code>--zero-ground</code>, and
                  Tailwind's theme name <code>--color-zero-ground</code>, which
                  points at it. The utilities come from the theme name (
                  <code>bg-zero-ground</code>, <code>text-zero-text-2</code>,{" "}
                  <code>border-zero-line</code>), and components read{" "}
                  <code>var(--color-zero-…)</code> inside arbitrary values. To
                  change a colour, set the <code>--zero-</code> name; see{" "}
                  <Link href={link("/docs/guides/theme-tokens")}>
                    Theme zzzUI with its tokens
                  </Link>
                  .
                </p>
                <p>
                  Things are lifted by outline, never by shadow, so there is no
                  shadow colour. The swatches on this page are painted with the
                  tokens themselves: the accent ones follow the accent picked in
                  the site's header.
                </p>
              </>
            ),
            zh: (
              <>
                <p>
                  安装任意组件时，地基会写入项目的样式表，每种颜色都有两个名称：在{" "}
                  <code>:root</code> 上存放色值的 <code>--zero-ground</code>
                  ，以及指向它的 Tailwind 主题名{" "}
                  <code>--color-zero-ground</code>。工具类由主题名生成（
                  <code>bg-zero-ground</code>、<code>text-zero-text-2</code>、
                  <code>border-zero-line</code>），组件则在任意值中读取{" "}
                  <code>var(--color-zero-…)</code>。要修改某种颜色，设置{" "}
                  <code>--zero-</code> 开头的那个名称即可，详见
                  <Link href={link("/docs/guides/theme-tokens")}>
                    用设计 token 定制 zzzUI 主题
                  </Link>
                  。
                </p>
                <p>
                  元素的层级靠描边区分，不靠阴影，因此没有阴影色。本页的色块直接用这些设计
                  token 绘制，强调色这一组会随页头所选的强调色变化。
                </p>
              </>
            ),
          })}
        </Prose>
        <CodeBlock code={twoNames} lang="css" title="globals.css" />
      </DocSection>

      <DocSection
        id="grounds"
        title={pick({ en: "Grounds and surfaces", zh: "底色与面板色" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                From the page up, each step is a little lighter charcoal: the
                ground is the page, surface the panels and cards on it, raised
                the rows and quiet buttons on those, lifted the hover on raised.
                Void and ink sit below the ground, for bars, wells and outlines.
              </p>
            ),
            zh: (
              <p>
                从页面往上，每一级都是略亮一点的炭灰：底色（ground）是页面本身，面板色（surface）用于其上的面板和卡片，浮起色（raised）用于面板上的列表行和次要按钮，lifted
                是浮起色元素的悬停状态。void 与 ink
                比底色更深，用于横条、凹槽和描边。
              </p>
            ),
          })}
        </Prose>
        <Swatches swatches={grounds} />
      </DocSection>

      <DocSection id="text" title={pick({ en: "Text", zh: "文字" })}>
        <Prose>
          {pick({
            en: (
              <p>
                Three greys, each shown on the ground (left) and on surface
                (right). The ratios are the ones the tokens are tuned to; even
                the quietest grey passes WCAG AA for small text on a panel.
              </p>
            ),
            zh: (
              <p>
                三档文字灰，每档分别显示在底色（左）和面板色（右）上。所列对比度即这些设计
                token 的调校目标；即使是最暗的一档，在面板上用作小字号文字也满足
                WCAG AA。
              </p>
            ),
          })}
        </Prose>
        <Swatches swatches={texts} />
      </DocSection>

      <DocSection
        id="accent"
        title={pick({ en: "Accent and focus", zh: "强调色与焦点色" })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  The accent marks what is active and fills primary buttons and
                  selected tabs, with ink text on it. Its hover and pressed
                  shades are <code>accent-hi</code> and <code>accent-lo</code>.
                  Lime, the default, keeps shades tuned by hand; every other
                  preset mixes them from the accent in oklab, 22% toward white
                  and 18% toward black.
                </p>
                <p>
                  Focus has a colour of its own, a yellow close to lime: the
                  selection frame around whatever has focus and around the
                  chosen row. Against the accent it is only 1.1 : 1, so the
                  frame always keeps an ink gap inside it, and a focused primary
                  button still shows its frame.
                </p>
              </>
            ),
            zh: (
              <>
                <p>
                  强调色标示激活状态，用作主按钮和选中标签页的填充色，其上为墨黑文字。悬停色和按下色分别是{" "}
                  <code>accent-hi</code> 与 <code>accent-lo</code>。默认的 lime
                  使用手工调校的色值；其他预设在 oklab
                  空间中由强调色混合得出：悬停色混入 22% 的白，按下色混入 18%
                  的黑。
                </p>
                <p>
                  焦点有专属的颜色，是一种接近 lime
                  的黄色，用于围绕焦点元素和选中行的焦点框。它与强调色的对比度只有
                  1.1 :
                  1，因此焦点框内侧总留有一道墨黑间隙，主按钮获得焦点时，焦点框依然清晰可见。
                </p>
              </>
            ),
          })}
        </Prose>
        <Swatches swatches={accents} />
      </DocSection>

      <DocSection id="danger" title={pick({ en: "Danger", zh: "危险色" })}>
        <Prose>
          {pick({
            en: (
              <p>
                Red means danger and nothing else: destructive buttons, errors,
                fields that fail validation. That is why no accent preset is
                red.
              </p>
            ),
            zh: (
              <p>
                红色只表示危险：破坏性操作的按钮、错误、校验未通过的字段。正因如此，强调色预设中没有红色。
              </p>
            ),
          })}
        </Prose>
        <Swatches swatches={dangers} />
      </DocSection>

      <DocSection id="rarity" title={pick({ en: "Rarity", zh: "稀有度" })}>
        <Prose>
          {pick({
            en: (
              <p>
                Five tiers of worth for badges, card edges and list marks. Their
                hues are kept clear of the accent, the focus yellow and danger;
                each is at least 6.3 : 1 on the ground and 5 : 1 on raised, and
                ink on any of them is at least 6.8 : 1. Which components take a
                tier, and how: <Link href={link("/docs/rarity")}>Rarity</Link>.
              </p>
            ),
            zh: (
              <p>
                五档稀有度，用于徽章、卡片边缘和列表标记。它们的色相与强调色、焦点框的黄色和危险色都有明显区分；每档在底色上的对比度至少
                6.3 : 1，在浮起色上至少 5 : 1，其上的墨黑文字至少 6.8 :
                1。哪些组件接受档位、如何使用，见
                <Link href={link("/docs/rarity")}>Rarity</Link>。
              </p>
            ),
          })}
        </Prose>
        <Swatches swatches={rarities} />
      </DocSection>

      <DocSection
        id="hatch"
        title={pick({ en: "The hatching", zh: "斜线纹理" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                <code>--zero-hatch</code> is not a colour but a texture: fine
                diagonal lines of white at 2.5%, 2px wide every 6px, laid over
                dark fills. Panels, secondary buttons and the stage under these
                docs' demos wear it. Its 6px pitch is also built into{" "}
                <code>--zero-drift-step</code> in motion.css, so change one and
                you change the other.
              </p>
            ),
            zh: (
              <p>
                <code>--zero-hatch</code> 不是颜色，而是一种纹理：不透明度 2.5%
                的白色细斜线，线宽 2px，间距
                6px，叠在深色填充上。面板、次要按钮以及本文档示例的底板都用了它。它的
                6px 间距也写进了 motion.css 的 <code>--zero-drift-step</code>
                ，修改其中一个，就要同步修改另一个。
              </p>
            ),
          })}
        </Prose>
        <div
          aria-hidden
          className="grid h-28 place-items-center rounded-zero-box border-(length:--zero-stroke-thin) border-zero-line bg-(image:--zero-hatch) bg-zero-surface font-black font-zero text-zero-lg text-zero-text-3 italic"
        >
          --zero-hatch
        </div>
        <CodeBlock code={hatch} />
      </DocSection>

      <DocSection
        id="presets"
        title={pick({
          en: "The four accent presets",
          zh: "四个强调色预设",
        })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  Set <code>data-zero-accent</code> to a preset's name on{" "}
                  <code>&lt;html&gt;</code> for the whole page, or on any
                  element for what is inside it. A preset sets both names the
                  accent goes by, <code>--zero-accent</code> and{" "}
                  <code>--color-zero-accent</code>, from its raw value below.
                  Each swatch here sits inside its own{" "}
                  <code>data-zero-accent</code>, showing the pressed shade, the
                  accent and the hover shade. To let visitors choose one and
                  remember it, use the{" "}
                  <Link href={link("/docs/accent-switch")}>Accent switch</Link>{" "}
                  or the{" "}
                  <Link href={link("/docs/accent-picker")}>Accent picker</Link>.
                </p>
                <ul>
                  <li>
                    Ink text reads on every preset; amber, the darkest, is at 12
                    : 1. Each also reads as text on the ground and on raised
                    fills.
                  </li>
                  <li>No red among them: red is danger.</li>
                  <li>
                    Yellow is in, close to the focus yellow as lime already is.
                    The focus frame keeps its ink gap, so it still shows on an
                    accent fill.
                  </li>
                  <li>
                    Presets marked <em>near a tier</em> sit close to the
                    legendary tier's hue. They are fine on most pages; on a
                    screen that shows rarity, prefer lime or mono, so a tier is
                    never mistaken for the accent.
                  </li>
                </ul>
              </>
            ),
            zh: (
              <>
                <p>
                  在 <code>&lt;html&gt;</code> 上将{" "}
                  <code>data-zero-accent</code>{" "}
                  设为某个预设的名称，作用于整个页面；设在任意元素上，则只作用于该元素内部。预设会用下面列出的色值同时设置强调色的两个名称：
                  <code>--zero-accent</code> 与 <code>--color-zero-accent</code>
                  。这里每个色块都放在各自的 <code>data-zero-accent</code>{" "}
                  中，依次显示按下色、强调色与悬停色。要让访客自行选择并保存所选结果，请使用
                  <Link href={link("/docs/accent-switch")}>Accent switch</Link>{" "}
                  或
                  <Link href={link("/docs/accent-picker")}>Accent picker</Link>
                  。
                </p>
                <ul>
                  <li>
                    每个预设上的墨黑文字都清晰可读，最暗的 amber 为 12 :
                    1。各预设用作文字时，在底色和浮起色上也都清晰可读。
                  </li>
                  <li>预设中没有红色，因为红色表示危险。</li>
                  <li>
                    yellow 在预设之列，它和 lime
                    一样接近焦点框的黄色。焦点框内侧留有墨黑间隙，因此在强调色填充上依然可见。
                  </li>
                  <li>
                    标有「近似稀有度色」的预设与传说档位的色相相近。多数页面上使用无妨；在显示稀有度的界面上，宜选用
                    lime 或 mono，以免把档位误认为强调色。
                  </li>
                </ul>
              </>
            ),
          })}
        </Prose>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-3">
          {presets.map((preset) => (
            <li
              key={preset.name}
              data-zero-accent={preset.name}
              className="grid content-start overflow-hidden rounded-zero-box border-(length:--zero-stroke-thin) border-zero-line bg-zero-void"
            >
              <div
                aria-hidden
                className="grid h-20 grid-cols-[1fr_3fr_1fr] border-zero-line border-b-(length:--zero-stroke-thin)"
              >
                <span className="bg-zero-accent-lo" />
                <span className="grid place-items-center bg-zero-accent font-black font-zero text-zero-ink text-zero-md italic">
                  Aa
                </span>
                <span className="bg-zero-accent-hi" />
              </div>
              <div className="grid gap-1.5 p-3">
                <span className="font-black font-zero text-zero-md italic">
                  {preset.name}
                </span>
                <span className="grid gap-0.5 font-mono text-[0.7rem] text-zero-text-3">
                  <span>--zero-accent-{preset.name}</span>
                  <span>{preset.hex}</span>
                </span>
                {preset.nearTier ? (
                  <span className="font-medium font-zero-text text-zero-text-3 text-zero-xs">
                    {pick({ en: "near a tier", zh: "近似稀有度色" })}
                  </span>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection
        id="own"
        title={pick({ en: "Colours of your own", zh: "使用自己的颜色" })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  For an accent no preset gives, set{" "}
                  <code>data-zero-accent="custom"</code> and both names inline;
                  the hover and pressed shades are then mixed from it, as for
                  the presets. The Accent picker does exactly this, and refuses
                  a colour that ink does not read on at 7 : 1. Keep it bright,
                  and keep it away from red.
                </p>
                <p>
                  Any other colour changes the same way as every token: set its{" "}
                  <code>--zero-</code> name on <code>:root</code>, after the
                  foundation. The ratios on this page are for the values zzzUI
                  ships; with your own, check text on the ground and on surface,
                  and ink on the accent, again. The whole method is in{" "}
                  <Link href={link("/docs/guides/theme-tokens")}>
                    Theme zzzUI with its tokens
                  </Link>
                  .
                </p>
              </>
            ),
            zh: (
              <>
                <p>
                  需要预设之外的强调色时，设置{" "}
                  <code>data-zero-accent="custom"</code>
                  ，并以内联样式写入两个名称；悬停色和按下色随即由它混合得出，与预设相同。Accent
                  picker 正是这样做的，并会拒绝墨黑文字对比度达不到 7 : 1
                  的颜色。所选颜色应足够亮，并避开红色。
                </p>
                <p>
                  其他颜色的修改方式与所有设计 token 相同：在地基之后的{" "}
                  <code>:root</code> 中设置它以 <code>--zero-</code>{" "}
                  开头的名称。本页所列对比度针对的是 zzzUI
                  自带的色值；换成自己的颜色后，请重新检查文字在底色和面板色上的对比度，以及墨黑文字在强调色上的对比度。完整做法见
                  <Link href={link("/docs/guides/theme-tokens")}>
                    用设计 token 定制 zzzUI 主题
                  </Link>
                  。
                </p>
              </>
            ),
          })}
        </Prose>
        <CodeBlock code={custom} lang="tsx" title="layout.tsx" />
      </DocSection>
    </>
  );
}
