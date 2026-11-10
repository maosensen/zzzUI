import { LoadingScreen } from "@/components/blocks/loading-screen";
import { enter, type LangProps, link, pick } from "@/lib/i18n/server";
import { JsonLd } from "@/lib/seo/json-ld";
import { docGraph } from "@/seo/graph";
import { metadataFor } from "@/seo/site";
import { Block } from "../../_components/block";
import { DocHeader, DocSection, Prose } from "../../_components/doc";
import { Install } from "../../_components/install";

export const generateMetadata = metadataFor("/docs/blocks/loading-screen");

export default async function LoadingScreenPage({ params }: LangProps) {
  await enter(params);
  return (
    <>
      <JsonLd data={docGraph("/docs/blocks/loading-screen")} />
      <DocHeader
        title="Loading screen"
        lead={pick({
          en: "A game loading screen for React that plays like a scene: four stages, each with its own motion on the lattice behind, a progress bar that stalls and jumps, and a timeline you can pause and scrub.",
          zh: "React 游戏加载界面，整段过程像一场演出：四个阶段，背景点阵各用一种动效，进度条时停时跳，下方的时间轴可以暂停和拖动。",
        })}
      />
      <DocSection id="install">
        <Install item="loading-screen" />
      </DocSection>
      <DocSection id="preview">
        <Block name="loading-screen">
          <LoadingScreen />
        </Block>
      </DocSection>
      <DocSection id="behaviour">
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  Everything on screen is worked out from one number, the time:
                  which stage is running, the percentage, the tip, and the frame
                  the lattice shows. So the bar at the bottom can pause the
                  scene, drag it to any moment and play it again, and R restarts
                  it while focus is inside. When the last stage ends the tip
                  gives way to the button that starts the game.
                </p>
                <p>
                  The progress follows a curve written in the file, with stalls
                  and jumps like real loading. In a game, drop the bar at the
                  bottom and drive the time from your loader's real progress;
                  the stages, their titles, tips and motions are one array at
                  the top.
                </p>
                <p>
                  Under reduced motion it opens on the last frame, paused, with
                  the bar still there to play it.
                </p>
                <p>
                  Built from <a href={link("/docs/lattice")}>Lattice</a>,{" "}
                  <a href={link("/docs/loader")}>Loader</a>,{" "}
                  <a href={link("/docs/progress")}>Progress</a>,{" "}
                  <a href={link("/docs/slider")}>Slider</a>,{" "}
                  <a href={link("/docs/button")}>Button</a>,{" "}
                  <a href={link("/docs/kbd")}>Kbd</a>. It installs those with
                  it.
                </p>
              </>
            ),
            zh: (
              <>
                <p>
                  界面上的一切都由一个数算出，也就是时刻：当前所处的阶段、百分比、提示，以及点阵显示的那一帧。所以底部的时间轴可以暂停整段过程、拖到任意时刻、重新播放；焦点在界面内时，按
                  R 可重新开始。最后一个阶段结束后，提示换成开始游戏的按钮。
                </p>
                <p>
                  进度按文件中写好的一条曲线变化，像真实的加载一样时停时跳。用在游戏里时，去掉底部的时间轴，改由加载器的实际进度驱动时刻；各阶段的标题、提示与动效集中在文件顶部的一个数组里。
                </p>
                <p>
                  系统开启「减少动态效果」时，界面直接显示最后一帧并保持暂停，仍可通过时间轴播放。
                </p>
                <p>
                  由 <a href={link("/docs/lattice")}>Lattice</a>、
                  <a href={link("/docs/loader")}>Loader</a>、
                  <a href={link("/docs/progress")}>Progress</a>、
                  <a href={link("/docs/slider")}>Slider</a>、
                  <a href={link("/docs/button")}>Button</a>、
                  <a href={link("/docs/kbd")}>Kbd</a>{" "}
                  组成，安装此代码块时会一并安装这些组件。
                </p>
              </>
            ),
          })}
        </Prose>
      </DocSection>
    </>
  );
}
