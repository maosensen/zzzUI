import Link from "next/link";
import { enter, type LangProps, link, pick } from "@/lib/i18n/server";
import { JsonLd } from "@/lib/seo/json-ld";
import { docGraph } from "@/seo/graph";
import { metadataFor } from "@/seo/site";
import { A11ySection } from "../_components/a11y-section";
import { Demo } from "../_components/demo";
import { DocHeader, DocSection, PropsTable, Prose } from "../_components/doc";
import { Install } from "../_components/install";
import LoaderMotions from "../_demos/loader-motions";
import LoaderShapes from "../_demos/loader-shapes";
import LoaderUsage from "../_demos/loader-usage";

export const generateMetadata = metadataFor("/docs/loader");

export default async function LoaderPage({ params }: LangProps) {
  await enter(params);
  return (
    <>
      <JsonLd data={docGraph("/docs/loader")} />
      <DocHeader
        title="Loader"
        lead={pick({
          en: "A loader made of cells cut on the slant: ten motions drawn from zzzUI's own parts, three sizes, and the colour of the text class you give it.",
          zh: "由斜切格子组成的加载指示器：十种动效取材于 zzzUI 自己的组件，三种尺寸，颜色由传入的文字颜色类决定。",
        })}
      />
      <DocSection id="install">
        <Install item="loader" />
      </DocSection>
      <DocSection id="examples">
        <Demo
          file="loader-motions"
          title={pick({ en: "The ten motions", zh: "十种动效" })}
        >
          <LoaderMotions />
        </Demo>
        <Demo
          file="loader-usage"
          title={pick({
            en: "Sizes, in a button, beside text",
            zh: "尺寸、置于按钮内、置于文字旁",
          })}
        >
          <LoaderUsage />
        </Demo>
        <Demo
          file="loader-shapes"
          title={pick({ en: "Shapes and colours", zh: "形状与颜色" })}
        >
          <LoaderShapes />
        </Demo>
      </DocSection>
      <DocSection id="behaviour">
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  Each motion is one of zzzUI's own gestures as cells:{" "}
                  <code>sweep</code> is the sheen that crosses a button,{" "}
                  <code>fill</code> a hold button filling and draining,{" "}
                  <code>charge</code> a gauge lighting segment by segment,{" "}
                  <code>hazard</code> warning stripes on the march. The cells
                  lean on <code>--zero-slant</code>, so a loader is cut like the
                  button it sits in.
                </p>
                <p>
                  It reports itself as a status named "Loading". Pass{" "}
                  <code>label</code> to say what is loading, or{" "}
                  <code>label={"{null}"}</code> when the text beside it already
                  says so. Under reduced motion it holds one frame.
                </p>
                <p>
                  A loader is a small{" "}
                  <Link href={link("/docs/lattice")}>Lattice</Link>: for other
                  sizes, a motion of your own or one that follows the pointer,
                  use that. For the plain turning icon, there is{" "}
                  <Link href={link("/docs/spinner")}>Spinner</Link>.
                </p>
              </>
            ),
            zh: (
              <>
                <p>
                  每种动效都是 zzzUI 自有的一种动作，用格子重新画出：
                  <code>sweep</code> 是按钮上扫过的高光，<code>fill</code>{" "}
                  是按住按钮的填充条增长与缩短，<code>charge</code>{" "}
                  是数值条逐段点亮，<code>hazard</code>{" "}
                  是行进中的警示条纹。格子的倾角取自 <code>--zero-slant</code>
                  ，所以加载指示器与它所在的按钮切角一致。
                </p>
                <p>
                  读屏软件会将其读作名为「Loading」的状态。可传入{" "}
                  <code>label</code>{" "}
                  说明正在加载的内容；若旁边的文字已有说明，则传入{" "}
                  <code>label={"{null}"}</code>
                  。系统开启「减少动态效果」时，它停在一帧上。
                </p>
                <p>
                  Loader 是一块小尺寸的{" "}
                  <Link href={link("/docs/lattice")}>Lattice</Link>
                  ：需要其他尺寸、自定义动效或跟随指针时，直接使用
                  Lattice。只需要一个旋转的图标时，使用{" "}
                  <Link href={link("/docs/spinner")}>Spinner</Link>。
                </p>
              </>
            ),
          })}
        </Prose>
      </DocSection>
      <A11ySection slug="loader" />
      <DocSection id="props">
        <PropsTable
          part="Loader"
          rows={[
            {
              name: "motion",
              type: '"sweep" | "fill" | "charge" | "pulse" | "chase" | "scan" | "levels" | "cascade" | "static" | "hazard" | "terrain"',
              default: '"sweep"',
              description: pick({
                en: "Which motion lights the cells.",
                zh: "点亮格子的动效。",
              }),
            },
            {
              name: "size",
              type: '"sm" | "md" | "lg"',
              default: '"md"',
              description: pick({
                en: "20, 40 or 72 px tall. sm sits in a line of text or a button.",
                zh: "高 20、40 或 72 px。sm 可置于一行文字或按钮内。",
              }),
            },
            {
              name: "mask",
              type: '"diamond" | "frame"',
              description: pick({
                en: "A diamond, or only the outer two rows of cells.",
                zh: "菱形，或只保留最外两圈格子。",
              }),
            },
            {
              name: "label",
              type: "string | null",
              default: '"Loading"',
              description: pick({
                en: "What a screen reader hears. null hides the loader from it, for when the text beside it says what is happening.",
                zh: "读屏软件读出的内容。传入 null 时对读屏软件隐藏，用于旁边文字已有说明的情况。",
              }),
            },
            {
              name: "speed",
              type: "number",
              default: "1",
              description: pick({
                en: "How fast the motion runs.",
                zh: "动效的播放速度。",
              }),
            },
            {
              name: "paused",
              type: "boolean",
              default: "false",
              description: pick({
                en: "Holds the current frame.",
                zh: "停在当前帧。",
              }),
            },
            {
              name: "className",
              type: "string",
              description: pick({
                en: "Goes to the canvas: text-* colours the lit cells, border-* the grid at rest.",
                zh: "作用于画布：text-* 设置亮格的颜色，border-* 设置静止格网的颜色。",
              }),
            },
          ]}
        />
      </DocSection>
    </>
  );
}
