<p align="center">
  <a href="https://zzzui.catforest.dev/zh">
    <img src="public/og.png" alt="zzzUI：适用于 shadcn、基于 Base UI 的暗色游戏 UI 组件库" width="100%">
  </a>
</p>

<p align="center">
  <a href="README.md">English</a> · <b>简体中文</b> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://github.com/maosensen/zzzUI/releases"><img alt="Release" src="https://img.shields.io/github/v/release/maosensen/zzzUI?style=flat-square&label=release&color=cde31c&labelColor=161616"></a>
  <a href="LICENSE"><img alt="MIT 许可证" src="https://img.shields.io/badge/licence-MIT-cde31c?style=flat-square&labelColor=161616"></a>
  <a href="https://zzzui.catforest.dev/zh/docs"><img alt="shadcn registry" src="https://img.shields.io/badge/shadcn-registry-f4f4ef?style=flat-square&labelColor=161616"></a>
  <a href="https://zzzui.catforest.dev/zh/docs/ai"><img alt="面向 AI 编程助手" src="https://img.shields.io/badge/AI-llms.txt%20%C2%B7%20Markdown%20%C2%B7%20MCP-f4f4ef?style=flat-square&labelColor=161616"></a>
</p>

# zzzUI

**一套仅暗色、游戏 UI 风格鲜明的 React 组件库**：同一角度的斜切块、墨黑粗描边、一种荧光强调色。
基于 [shadcn](https://ui.shadcn.com) 与 [Base UI](https://base-ui.com)，通过 shadcn registry
安装；从设计之初就支持把安装和日常开发交给 AI 编程助手。

**[文档](https://zzzui.catforest.dev/zh/docs)** ·
[代码块](https://zzzui.catforest.dev/zh/docs/blocks) ·
[图表](https://zzzui.catforest.dev/zh/docs/charts) ·
[示例应用](https://zzzui.catforest.dev/zh/examples) ·
[AI 编程助手](https://zzzui.catforest.dev/zh/docs/ai) ·
[更新日志](https://zzzui.catforest.dev/zh/docs/changelog)

- **83 个组件、12 个代码块、59 个图表、30 个图标。** 既有表单、浮层、表格、菜单、聊天这类常用组件，
  也有只在游戏里用得上的：会留下伤害残影的数值条、快捷栏、横幅、任务目标、奖励进度、环形菜单，以及跟随指针的斜切点阵。
- **代码归你所有。** shadcn 把每个文件复制到项目里：可以随意修改，也不会在背后被悄悄更新。
- **一个角度决定整体观感。** 所有切角都出自同一个设计 token `--zero-slant`。修改这个值，按钮、标签页、
  输入框和徽章的切角会随之一起变化，描边依然粗细均匀。
- **为 AI 编程助手而设计。** 一段提示词即可完成安装；每页文档都有 Markdown 版本；shadcn 的 MCP
  服务器可以浏览并安装组件；在 `AGENTS.md` 里加几行规则，它就会始终使用 zzzUI 的设计 token。
- **无障碍有底层保障。** 焦点、键盘操作与 ARIA 由 Base UI 处理；每个可交互组件的文档都列出了按键操作；
  系统开启「减少动态效果」后，所有动效都会停止。

## 快速开始

项目需已配置好 shadcn（有 `components.json`），并使用 **React 19** 和 **Tailwind CSS v4**。

### 交给 AI 编程助手

把下面这段提示词粘贴给 Claude Code、Cursor、Codex 等能在项目中执行命令的 AI 编程助手。
提示词保持英文，和它要读的文档语言一致：

```text
Set up zzzUI in this project. zzzUI is a dark, game-UI React component library installed from a shadcn registry. Its docs for agents: https://zzzui.catforest.dev/llms.txt (every docs page is also Markdown at its address plus .md).

1. If there is no components.json, set up shadcn first (zzzUI needs Tailwind CSS v4 and React 19): pnpm dlx shadcn@latest init
2. Add the registry: pnpm dlx shadcn@latest registry add @zzzui=https://zzzui.catforest.dev/r/{name}.json
3. Install the theme and a first component: pnpm dlx shadcn@latest add @zzzui/theme @zzzui/button
4. Load Montserrat's true italic as https://zzzui.catforest.dev/docs.md says (outside Next.js: https://zzzui.catforest.dev/docs/frameworks.md).
5. Copy the rules from https://zzzui.catforest.dev/docs/ai.md (the AGENTS.md block) into this project's AGENTS.md or CLAUDE.md.

Use this project's package manager in place of pnpm dlx. Before using a component, read its page, such as https://zzzui.catforest.dev/docs/button.md.
```

### 手动安装

每个项目只需注册一次 `@zzzui` 命名空间，之后按需添加组件：

```bash
pnpm dlx shadcn@latest registry add @zzzui=https://zzzui.catforest.dev/r/{name}.json
pnpm dlx shadcn@latest add @zzzui/button @zzzui/gauge @zzzui/hold-button
```

安装第一个组件时会一并装上**地基**：设计 token、动效和斜切块的样式写入样式表，字体在布局中加载。
组件文件则放在 `components/zero/`。

```tsx
import { Button } from "@/components/zero/button";
import { Gauge, GaugeLabel, GaugeValue } from "@/components/zero/gauge";
import { HoldButton } from "@/components/zero/hold-button";

export function Launch() {
  return (
    <div className="grid gap-4 bg-zero-ground p-6">
      <Gauge value={68} segments={5} tone="rare">
        <GaugeLabel>Shield</GaugeLabel>
        <GaugeValue />
      </Gauge>
      <div className="flex gap-3">
        <Button>Deploy</Button>
        <HoldButton variant="danger" onConfirm={() => {}}>
          Hold to abort
        </HoldButton>
      </div>
    </div>
  );
}
```

Next.js 的完整步骤见[快速开始](https://zzzui.catforest.dev/zh/docs)；使用 Vite、TanStack Start、
React Router 或 Astro 时，见[其他框架](https://zzzui.catforest.dev/zh/docs/frameworks)。

## 面向 AI 编程助手

不加约束时，AI 编程助手往往会写死颜色值、手写高度，甚至另加一套浅色主题。下面这些资料能让它
按设计本意使用这套组件库：

| 内容 | 位置 | 作用 |
| --- | --- | --- |
| 安装提示词 | [快速开始](#交给-ai-编程助手) | 一次装好 registry、主题和使用规则 |
| llms.txt | [`/llms.txt`](https://zzzui.catforest.dev/llms.txt) | 列出所有文档页，每页附一行简介 |
| Markdown 版文档 | `/docs/<页面>.md`，例如 [`/docs/button.md`](https://zzzui.catforest.dev/docs/button.md) | 安装命令、每个示例的源码、按键与属性 |
| 完整文档 | [`/llms-full.txt`](https://zzzui.catforest.dev/llms-full.txt) | 所有页面合并成一个文件 |
| shadcn 的 MCP 服务器 | `pnpm dlx shadcn@latest mcp init --client claude` | 搜索 `@zzzui` 的条目，并按名称安装 |
| `AGENTS.md` 规则 | [AI 编程助手](https://zzzui.catforest.dev/zh/docs/ai#agents) | 让它始终使用 zzzUI 的设计 token、尺寸预设和暗色底色 |

每页文档顶部都有「复制为 Markdown」按钮，旁边的菜单里还能直接在 Claude 或 ChatGPT 中打开这一页。

## 全套内容

| 分组 | 数量 | 包括 |
| --- | ---: | --- |
| 组件 | 11 | Button、Input、Field、Form、Select、Checkbox、Radio group、Switch、Slider、Tabs 等 |
| 浮层 | 8 | Dialog、Alert dialog、Sheet、Drawer、Cut-in、Popover、Tooltip、Dropdown menu |
| 反馈 | 4 | Alert、Progress、Skeleton、Toast |
| 数据展示 | 8 | Card、Table、Badge、Avatar、Chart、Sparkline、Ticker、Carousel |
| 导航 | 4 | Breadcrumb、Pagination、Sidebar、Navigation menu |
| 展开与切换 | 5 | Accordion、Collapsible、Toggle、Toggle group、Separator |
| 命令 | 5 | Command、Combobox、Context menu、Menubar、Hover card |
| 更多输入 | 7 | Input OTP、Input group、Button group、Native select、Kbd、Label、Calendar |
| 布局及其他 | 8 | Item、Empty、Scroll area、Aspect ratio、Spinner、Loader、Resizable、Masonry |
| 聊天 | 8 | Message、Bubble、Marker、Attachment、Code block、Trace、Message scroller、Questionnaire |
| 游戏 | 15 | Lattice、Gauge、Inventory、Hold button、Counter、Objectives、Dialogue、Compass、Radial menu、Reward track 等 |

**代码块**：每个都是一整屏界面，写在一个文件里，一条命令即可安装。包括标题界面、设置菜单、加载界面、暂停菜单、
任务简报、角色选择、装备配置、排行榜、HUD、社区动态、等级奖励和每日日程。

**图表**：59 个 zzzUI 风格的 Recharts 图表，分为面积图、柱状图、折线图、饼图、雷达图、径向图和提示框
七类，每个图表都可以单独安装。

**地基**：设计 token、动效时长、30 个为 zzzUI 绘制的图标、四种强调色预设、五档稀有度、圆角预设、
从右到左排版支持，以及组件共用的 Hooks。

**指南**：游戏设置菜单、带伤害残影的血条、主题、无障碍、动效、表单、多语言和组件组合。

## 定制

所有设计 token 都声明在 `:root` 上。在自己的样式表里覆盖其中任意一个，组件都会随之变化：

```css
:root {
  --zero-slant: 8deg; /* 比默认的 14deg 更平缓的切角 */
}
```

```tsx
// 圆角预设：none（默认，斜切）、sm、md、lg、full
// 强调色：lime、amber、mono、yellow 四种预设，或用 "custom" 指定自己的颜色
<html lang="zh-CN" data-zero-radius="md" data-zero-accent="amber">
```

详见[主题](https://zzzui.catforest.dev/zh/docs/guides/theme-tokens)、
[颜色](https://zzzui.catforest.dev/zh/docs/colors)和
[Accent switch](https://zzzui.catforest.dev/zh/docs/accent-switch)。

## 风格五则

1. **只切角，不倒圆。** 每个元素都是同一角度的斜切块；并排放置时，彼此嵌合。
2. **以描边分层，不用阴影。** 用墨黑粗描边加一道较暗的细线区分层次。
3. **一种强调色标出激活的元素**，黄色焦点框标出获得焦点的元素。
4. **动效各有其用。** 按下时迅速，松开时回弹，弹出层展开、收起都有过渡；开启「减少动态效果」后全部停止。
5. **仅暗色。** 不提供浅色主题；`@zzzui/theme` 会把 shadcn 自带的变量指向 zzzUI 的配色，
   让页面其余部分保持统一。

## 常见问题

**能和 shadcn/ui 的组件放在同一个项目里吗？** 可以。zzzUI 的文件写入 `components/zero/` 与
`lib/zero/`，只在彼此之间引用。zzzUI 基于 Base UI，而 shadcn/ui 的组件可能基于 Radix；两者可以共存，
打包时只包含实际用到的组件。

**只能用来做游戏吗？** 不是。同一套斜切块也能搭出日常应用，比如商店、账本、团队页面。
两种用法在[首页](https://zzzui.catforest.dev/zh)和
[示例应用](https://zzzui.catforest.dev/zh/examples)里都能看到。

**怎么更新？** 重新安装即可：`shadcn add` 会覆盖所选的文件。各版本的变化见[更新日志](CHANGELOG.md)
（英文）。

更多问题见[常见问题](https://zzzui.catforest.dev/zh/docs/faq)。文档站提供英文和中文两个版本。

## 开发

```bash
pnpm install
~/github/catforest/dev start zzzUI   # 作者本机的进程管理器；其他环境用 pnpm dev
pnpm build          # 先生成 registry（public/r）和 Markdown 版文档
pnpm lint           # Biome
pnpm a11y           # 用 axe 检查每个页面，桌面与手机宽度各一遍
pnpm snapshots      # 每个示例的视觉快照
pnpm seo:audit      # 检查元数据、站点地图、llms.txt 与 JSON-LD
```

开发服务器使用 4374 端口。整个站点是一个 Next.js 应用，分为三部分：`/` 是展示页，`/docs` 是文档，
`/studio` 是仅在本地可用的工作台。registry 由 `scripts/build-registry.mts` 生成；Markdown 版文档由
`scripts/build-llms.mts` 生成，它会读取每页文档的源码。项目规划、各阶段目标和每一项带日期的决定见
[docs/plan.md](docs/plan.md)；面向贡献者与 AI 编程助手的约定见 [AGENTS.md](AGENTS.md)。

## 同人作品

zzzUI 是非官方的同人作品。名称是为了向《绝区零》（Zenless Zone Zero）致敬，与 HoYoverse（米哈游）及
该游戏没有任何关联，也未获其认可。项目没有使用该游戏的任何标志、字体、图标、美术或文字；
所有图形、字形与示例内容均为原创。本项目为非商业开源项目。

## 许可证

[MIT](LICENSE) © maosensen，以 [catforest](https://catforest.dev) 名义发布。
