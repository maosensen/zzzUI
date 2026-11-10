import Link from "next/link";
import { enter, type LangProps, link, pick } from "@/lib/i18n/server";
import { JsonLd } from "@/lib/seo/json-ld";
import { docGraph } from "@/seo/graph";
import { metadataFor } from "@/seo/site";
import { A11ySection } from "../_components/a11y-section";
import { Demo } from "../_components/demo";
import { DocHeader, DocSection, PropsTable, Prose } from "../_components/doc";
import { Install } from "../_components/install";
import LatticeBackdrop from "../_demos/lattice-backdrop";
import LatticeCustom from "../_demos/lattice-custom";
import LatticeMotions from "../_demos/lattice-motions";
import LatticeSurfaces from "../_demos/lattice-surfaces";

export const generateMetadata = metadataFor("/docs/lattice");

export default async function LatticePage({ params }: LangProps) {
  await enter(params);
  return (
    <>
      <JsonLd data={docGraph("/docs/lattice")} />
      <DocHeader
        title="Lattice"
        lead={pick({
          en: "A canvas of small cells, cut on the slant like everything else and lit by a motion. A backdrop that follows the pointer, a card's surface, a loader: one engine, no dependencies.",
          zh: "一块由小格子组成的画布：格子和其他元素一样按斜切角度切出，由动效逐格点亮。跟随指针的背景、卡片的表面、加载指示器都出自同一个引擎，不依赖任何第三方库。",
        })}
      />
      <DocSection id="install">
        <Install item="lattice" />
      </DocSection>
      <DocSection id="examples">
        <Demo
          file="lattice-backdrop"
          title={pick({
            en: "A backdrop that follows the pointer",
            zh: "跟随指针的背景",
          })}
        >
          <LatticeBackdrop />
        </Demo>
        <Demo
          file="lattice-motions"
          title={pick({ en: "The ten motions", zh: "十种动效" })}
        >
          <LatticeMotions />
        </Demo>
        <Demo
          file="lattice-surfaces"
          title={pick({
            en: "Card surfaces, in a rarity's colour",
            zh: "卡片表面，使用稀有度的颜色",
          })}
        >
          <LatticeSurfaces />
        </Demo>
        <Demo
          file="lattice-custom"
          title={pick({
            en: "A motion of your own, in a diamond",
            zh: "自定义动效，菱形遮罩",
          })}
        >
          <LatticeCustom />
        </Demo>
      </DocSection>
      <DocSection id="behaviour">
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  The grid is sheared by <code>--zero-slant</code> and so is
                  every cell, so a block of cells is a slab and a column of them
                  leans like the lettering. Change the token and the lattice
                  re-cuts with the buttons around it; under a corner preset,
                  where the slant is zero, the cells stand upright. Nothing
                  glows: a lit cell grows and fills.
                </p>
                <p>
                  Lit cells take the text colour and the grid at rest takes the
                  border colour, so <code>text-zero-rarity-epic</code> recolours
                  a lattice the way it recolours an icon. By default that is the
                  accent, and it follows the accent when it is switched.
                </p>
                <p>
                  A motion depends only on the time it is given. So a lattice
                  can be paused on any frame, and under reduced motion it draws
                  one frame and holds it, with no pointer following. One
                  animation loop draws every lattice on the page, and a lattice
                  off screen is not drawn at all.
                </p>
                <p>
                  With <code>interactive</code> the lattice listens for the
                  pointer on the window, not on itself, so it still follows when
                  it sits behind text and buttons. Without <code>bleed</code> a
                  lattice is a slab, its two ends cut on the slant; with it the
                  cells fill the whole box, for a backdrop. For a small one that
                  says something is loading, use{" "}
                  <Link href={link("/docs/loader")}>Loader</Link>.
                </p>
              </>
            ),
            zh: (
              <>
                <p>
                  格网按 <code>--zero-slant</code>{" "}
                  剪切，每个格子也按同一角度切出，所以一片格子就是一块斜切块，一列格子的倾角与斜体字一致。修改这个
                  token，点阵会和周围的按钮一起改变切角；使用圆角预设时斜切角度为
                  0，格子变为直立。点阵不发光：格子被点亮时变大并填满。
                </p>
                <p>
                  亮起的格子取文字颜色，静止的格网取边框颜色，所以{" "}
                  <code>text-zero-rarity-epic</code>{" "}
                  可以像给图标换色一样给点阵换色。默认使用强调色，切换强调色时点阵随之变化。
                </p>
                <p>
                  动效只依赖传入的时刻，所以点阵可以停在任意一帧；系统开启「减少动态效果」时，它只绘制一帧并保持不动，也不再跟随指针。页面上的所有点阵共用一个动画循环，离开视口的点阵不会绘制。
                </p>
                <p>
                  设置 <code>interactive</code> 后，点阵在 window
                  上监听指针，而不是在自身上监听，所以即使位于文字和按钮下方也能跟随。不设置{" "}
                  <code>bleed</code>{" "}
                  时，点阵本身是一块斜切块；设置后格子铺满整个容器，适合作背景。需要小尺寸的加载提示时，使用{" "}
                  <Link href={link("/docs/loader")}>Loader</Link>。
                </p>
              </>
            ),
          })}
        </Prose>
      </DocSection>
      <DocSection
        id="motions"
        title={pick({ en: "Writing a motion", zh: "编写动效" })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  A motion is a function <code>(cell, scene) =&gt; number</code>
                  : how lit this cell is at this moment, from 0 to 1. It works
                  in the lattice's own coordinates, before the shear, so
                  whatever it draws comes out cut on the slant without knowing
                  the angle.
                </p>
                <ul>
                  <li>
                    <code>cell.u</code> and <code>cell.v</code>: across and
                    down, 0 at the centre and ±1 at the edge of the shorter
                    side. <code>cell.col</code>, <code>cell.row</code>,{" "}
                    <code>cell.cols</code> and <code>cell.rows</code> count
                    cells, and <code>cell.seed</code> is a fixed random number
                    for the cell.
                  </li>
                  <li>
                    <code>scene.t</code>: the time in seconds, already scaled by{" "}
                    <code>speed</code>. <code>scene.pointer</code> is where the
                    pointer is (<code>u</code>, <code>v</code>, <code>on</code>
                    ), and <code>scene.ripples</code> lists where it has been,
                    each with the time it was <code>born</code>.
                  </li>
                </ul>
                <p>
                  Read nothing but those two arguments, and declare the function
                  outside the component so it is the same one on every render.
                  The built-in motions are in{" "}
                  <code>lib/zero/lattice-motions.ts</code>, to read and to copy
                  from.
                </p>
              </>
            ),
            zh: (
              <>
                <p>
                  动效是一个函数 <code>(cell, scene) =&gt; number</code>
                  ：返回这个格子此刻的亮度，取值 0 到
                  1。它使用点阵自身的坐标，也就是剪切之前的坐标，所以不需要知道角度，画出的图形自然带有斜切。
                </p>
                <ul>
                  <li>
                    <code>cell.u</code> 与 <code>cell.v</code>
                    ：横向与纵向坐标，中心为 0，短边的边缘为 ±1。
                    <code>cell.col</code>、<code>cell.row</code>、
                    <code>cell.cols</code>、<code>cell.rows</code>{" "}
                    是格子的行列序号与总数，<code>cell.seed</code>{" "}
                    是该格子固定的随机数。
                  </li>
                  <li>
                    <code>scene.t</code>：时刻，单位为秒，已乘以{" "}
                    <code>speed</code>。<code>scene.pointer</code>{" "}
                    是指针的位置（<code>u</code>、<code>v</code>、
                    <code>on</code>），<code>scene.ripples</code>{" "}
                    列出指针经过的位置，每项带有产生的时刻 <code>born</code>。
                  </li>
                </ul>
                <p>
                  函数只应读取这两个参数，并声明在组件之外，保证每次渲染拿到的是同一个函数。内置动效在{" "}
                  <code>lib/zero/lattice-motions.ts</code>{" "}
                  中，可以直接阅读或复制修改。
                </p>
              </>
            ),
          })}
        </Prose>
      </DocSection>
      <A11ySection slug="lattice" />
      <DocSection id="props">
        <PropsTable
          part="Lattice"
          rows={[
            {
              name: "motion",
              type: '"sweep" | "fill" | "charge" | "pulse" | "chase" | "scan" | "levels" | "cascade" | "static" | "hazard" | "terrain" | Motion',
              default: '"sweep"',
              description: pick({
                en: "A built-in motion by name, or a function of your own.",
                zh: "内置动效的名称，或自定义的动效函数。",
              }),
            },
            {
              name: "pitch",
              type: "number",
              default: "8",
              description: pick({
                en: "The distance between cells, in px. The lattice fits as many as its box holds.",
                zh: "格子的间距，单位为 px。点阵按容器大小排入尽可能多的格子。",
              }),
            },
            {
              name: "mask",
              type: '"diamond" | "frame" | (cell) => boolean',
              description: pick({
                en: "Leaves cells out of the grid: a diamond, a two-cell frame, or a test of your own.",
                zh: "从格网中去掉一部分格子：菱形、两格宽的边框，或自定义的判断函数。",
              }),
            },
            {
              name: "interactive",
              type: "boolean",
              default: "false",
              description: pick({
                en: "Follows the pointer and rings where it moves and clicks. The terrain motion uses both.",
                zh: "跟随指针，并在指针移动和点击处产生涟漪。terrain 动效会用到这两项。",
              }),
            },
            {
              name: "bleed",
              type: "boolean",
              default: "false",
              description: pick({
                en: "Fills the whole box, for a backdrop. Off, the lattice is a slab with its ends cut.",
                zh: "铺满整个容器，适合作背景。关闭时，点阵是一块两端带切角的斜切块。",
              }),
            },
            {
              name: "rest",
              type: "boolean",
              default: "true",
              description: pick({
                en: "Shows the unlit cells as a faint grid.",
                zh: "把未点亮的格子显示为一层暗色格网。",
              }),
            },
            {
              name: "speed",
              type: "number",
              default: "1",
              description: pick({
                en: "How fast time runs for this lattice.",
                zh: "这块点阵的时间流速。",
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
                en: "Size it here (it has no size of its own); text-* colours the lit cells, border-* the grid at rest.",
                zh: "在这里设置尺寸（组件本身没有默认尺寸）；text-* 设置亮格的颜色，border-* 设置静止格网的颜色。",
              }),
            },
          ]}
        />
      </DocSection>
    </>
  );
}
