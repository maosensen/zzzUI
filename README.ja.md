<p align="center">
  <a href="https://zzzui.catforest.dev">
    <img src="public/og.png" alt="zzzUI：shadcn 向け、Base UI ベースのダークなゲーム UI コンポーネントライブラリ" width="100%">
  </a>
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <b>日本語</b>
</p>

<p align="center">
  <a href="https://github.com/maosensen/zzzUI/releases"><img alt="Release" src="https://img.shields.io/github/v/release/maosensen/zzzUI?style=flat-square&label=release&color=cde31c&labelColor=161616"></a>
  <a href="LICENSE"><img alt="MIT ライセンス" src="https://img.shields.io/badge/licence-MIT-cde31c?style=flat-square&labelColor=161616"></a>
  <a href="https://zzzui.catforest.dev/docs"><img alt="shadcn registry" src="https://img.shields.io/badge/shadcn-registry-f4f4ef?style=flat-square&labelColor=161616"></a>
  <a href="https://zzzui.catforest.dev/docs/ai"><img alt="AI コーディングエージェント対応" src="https://img.shields.io/badge/AI-llms.txt%20%C2%B7%20Markdown%20%C2%B7%20MCP-f4f4ef?style=flat-square&labelColor=161616"></a>
</p>

# zzzUI

**ゲーム UI 風のデザインを備えた、ダークテーマ専用の React コンポーネントライブラリです。**
特徴は、同じ角度で斜めに切ったスラブ（両端を斜めに切ったブロック）、太い墨色のアウトライン、そして
1 色だけの蛍光アクセントです。[shadcn](https://ui.shadcn.com) と [Base UI](https://base-ui.com) を
ベースにしており、shadcn registry からインストールします。導入から実装まで AI コーディング
エージェントに任せられる設計です。

**[ドキュメント](https://zzzui.catforest.dev/docs)** ·
[ブロック](https://zzzui.catforest.dev/docs/blocks) ·
[チャート](https://zzzui.catforest.dev/docs/charts) ·
[サンプルアプリ](https://zzzui.catforest.dev/examples) ·
[AI エージェント](https://zzzui.catforest.dev/docs/ai) ·
[変更履歴](https://zzzui.catforest.dev/docs/changelog)

※ ドキュメントサイトは英語と中国語のみで、日本語で読めるのはこの README だけです。

- **コンポーネント 83、ブロック 12、チャート 59、アイコン 30。** フォーム、オーバーレイ、テーブル、
  メニュー、チャットといった定番に加えて、ゲームならではの部品もそろっています（ダメージの
  残像を表示するゲージ、ホットバー、カットイン、目標リスト、報酬トラック、ラジアルメニュー、
  ポインターに追従する斜めカットのドット格子など）。
- **コードは自分のものです。** shadcn が各ファイルをプロジェクトにコピーするので、自由に書き換えられ、
  知らないうちに更新されることもありません。
- **角度ひとつで全体の見た目が決まります。** 斜めのカットはすべて 1 つのトークン `--zero-slant` で
  決まります。値を変えると、ボタン、タブ、入力欄、バッジのカットの角度が一斉に変わり、それでも
  アウトラインの太さは均一に保たれます。
- **AI エージェントでの利用を前提に設計しています。** プロンプトひとつで導入が終わり、ドキュメントは全ページ
  Markdown でも読めます。shadcn の MCP サーバーから検索とインストールができ、`AGENTS.md` に数行足せば
  エージェントが zzzUI のトークンを守ってコードを書くようになります。
- **アクセシビリティは土台から。** フォーカス、キーボード操作、ARIA は Base UI が担います。操作できる
  コンポーネントはすべて、ドキュメントにキー操作を記載しています。OS の「視差効果を減らす」などの
  動きを減らす設定では、アニメーションが止まります。

## クイックスタート

shadcn をセットアップ済み（`components.json` があること）で、**React 19** と **Tailwind CSS v4**
を使うプロジェクトが必要です。

### AI コーディングエージェントに任せる

Claude Code、Cursor、Codex など、プロジェクトでコマンドを実行できるエージェントに次のプロンプトを
貼り付けてください。エージェントが読むドキュメントに合わせて、プロンプトは英語のままにしています。

```text
Set up zzzUI in this project. zzzUI is a dark, game-UI React component library installed from a shadcn registry. Its docs for agents: https://zzzui.catforest.dev/llms.txt (every docs page is also Markdown at its address plus .md).

1. If there is no components.json, set up shadcn first (zzzUI needs Tailwind CSS v4 and React 19): pnpm dlx shadcn@latest init
2. Add the registry: pnpm dlx shadcn@latest registry add @zzzui=https://zzzui.catforest.dev/r/{name}.json
3. Install the theme and a first component: pnpm dlx shadcn@latest add @zzzui/theme @zzzui/button
4. Load Montserrat's true italic as https://zzzui.catforest.dev/docs.md says (outside Next.js: https://zzzui.catforest.dev/docs/frameworks.md).
5. Copy the rules from https://zzzui.catforest.dev/docs/ai.md (the AGENTS.md block) into this project's AGENTS.md or CLAUDE.md.

Use this project's package manager in place of pnpm dlx. Before using a component, read its page, such as https://zzzui.catforest.dev/docs/button.md.
```

### 手動でインストールする

`@zzzui` の名前空間をプロジェクトごとに一度だけ登録し、あとは必要なものを追加します。

```bash
pnpm dlx shadcn@latest registry add @zzzui=https://zzzui.catforest.dev/r/{name}.json
pnpm dlx shadcn@latest add @zzzui/button @zzzui/gauge @zzzui/hold-button
```

最初のコンポーネントと一緒に**基盤**（ファウンデーション）も入ります。トークン、モーション、
スラブの形がスタイルシートに書き込まれ、フォントがレイアウトで読み込まれます。コンポーネント本体は
`components/zero/` に置かれます。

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

Next.js での詳しい手順は [Getting started](https://zzzui.catforest.dev/docs) に、Vite、
TanStack Start、React Router、Astro の場合は
[Other frameworks](https://zzzui.catforest.dev/docs/frameworks) にあります。

## AI コーディングエージェント向けの仕組み

エージェントに任せきりにすると、色を直書きしたり、高さを手で指定したり、ライトテーマを足したり
しがちです。zzzUI は、設計どおりに使わせるための仕組みを用意しています。

| 内容 | 場所 | エージェントにとっての役割 |
| --- | --- | --- |
| セットアップ用プロンプト | [クイックスタート](#ai-コーディングエージェントに任せる) | registry、テーマ、ルールを一度に導入 |
| llms.txt | [`/llms.txt`](https://zzzui.catforest.dev/llms.txt) | 全ページの一覧と、各ページの一行説明 |
| Markdown 版ドキュメント | `/docs/<ページ>.md`（例：[`/docs/button.md`](https://zzzui.catforest.dev/docs/button.md)） | インストールコマンド、各サンプルのソース、キー操作、props |
| ドキュメント全文 | [`/llms-full.txt`](https://zzzui.catforest.dev/llms-full.txt) | 全ページを 1 ファイルに |
| shadcn の MCP サーバー | `pnpm dlx shadcn@latest mcp init --client claude` | `@zzzui` のアイテムを検索し、名前でインストール |
| `AGENTS.md` 用ルール | [AI エージェント](https://zzzui.catforest.dev/docs/ai#agents) | zzzUI のトークン、サイズプリセット、暗い背景色を守らせる |

各ドキュメントページの上部には「Copy as Markdown」ボタンがあり、隣のメニューからそのページを Claude や ChatGPT で直接開けます。

## 収録内容

| グループ | 数 | 主な内容 |
| --- | ---: | --- |
| Components | 11 | Button、Input、Field、Form、Select、Checkbox、Radio group、Switch、Slider、Tabs など |
| Overlays | 8 | Dialog、Alert dialog、Sheet、Drawer、Cut-in、Popover、Tooltip、Dropdown menu |
| Feedback | 4 | Alert、Progress、Skeleton、Toast |
| Data display | 8 | Card、Table、Badge、Avatar、Chart、Sparkline、Ticker、Carousel |
| Navigation | 4 | Breadcrumb、Pagination、Sidebar、Navigation menu |
| Disclosure and toggles | 5 | Accordion、Collapsible、Toggle、Toggle group、Separator |
| Commands | 5 | Command、Combobox、Context menu、Menubar、Hover card |
| More inputs | 7 | Input OTP、Input group、Button group、Native select、Kbd、Label、Calendar |
| Layout and the rest | 8 | Item、Empty、Scroll area、Aspect ratio、Spinner、Loader、Resizable、Masonry |
| Chat | 8 | Message、Bubble、Marker、Attachment、Code block、Trace、Message scroller、Questionnaire |
| Game | 15 | Lattice、Gauge、Inventory、Hold button、Counter、Objectives、Dialogue、Compass、Radial menu、Reward track など |

**ブロック**は画面ひとつ分を 1 ファイルにまとめたもので、コマンド一行でインストールできます。
タイトル画面、設定メニュー、ローディング画面、ポーズメニュー、ミッションブリーフィング、キャラクター選択、ロードアウト、
リーダーボード、HUD、コミュニティフィード、レベル報酬、デイリースケジュールの 12 種類です。

**チャート**は zzzUI の見た目に合わせた Recharts のチャート 59 種類です。面グラフ、棒グラフ、
折れ線グラフ、円グラフ、レーダーチャート、ラジアルチャート、ツールチップの 7 系統に分かれ、
それぞれ個別にインストールできます。

**基盤**には、トークン、モーションの時間設定、zzzUI 用に描いたアイコン 30 種、アクセントカラーの
プリセット 4 種、5 段階のレアリティ、角丸のプリセット、RTL（右から左に書く言語）のレイアウト対応、コンポーネント共通の
Hooks が含まれます。

**ガイド**では、ゲームの設定メニュー、ダメージの残像を表示する HP バー、テーマ設定、アクセシビリティ、
モーション、フォーム、ローカライズ、組み合わせ方を解説しています。

## カスタマイズ

トークンはすべて `:root` に宣言されています。自分のスタイルシートで同じトークンを上書きすれば、
すべてのコンポーネントが追従します。

```css
:root {
  --zero-slant: 8deg; /* デフォルトの 14deg より緩やかな角度 */
}
```

```tsx
// 角のプリセット：none（デフォルト、斜め切り）、sm、md、lg、full
// アクセントカラー：lime、amber、mono、yellow の 4 種、または "custom" で任意の色
<html lang="ja" data-zero-radius="md" data-zero-accent="amber">
```

詳しくは [Theming](https://zzzui.catforest.dev/docs/guides/theme-tokens)、
[Colours](https://zzzui.catforest.dev/docs/colors)、
[Accent switch](https://zzzui.catforest.dev/docs/accent-switch) を参照してください。

## 見た目を決める 5 つのルール

1. **角は切る、丸めない。** どの要素も同じ角度で端を切ったスラブで、並べると斜めの辺どうしが
   かみ合います。
2. **影ではなくアウトラインで重なりを示す。** 太い墨色のアウトラインと控えめな二本目の線で
   階層を分けます。
3. **アクセントカラーはアクティブな要素に使い**、フォーカスは黄色の枠で示します。
4. **動きには役割がある。** 押すと素早く沈み、離すと弾んで戻ります。ポップアップは広がるように開き、
   折りたたむように閉じます。動きを減らす設定では、すべて止まります。
5. **ダークのみ。** ライトテーマはありません。`@zzzui/theme` を入れると、shadcn 側の変数も zzzUI の
   配色を指すようになり、ページ全体の見た目がそろいます。

## よくある質問

**shadcn/ui のコンポーネントと同じプロジェクトで使えますか？** 使えます。zzzUI のファイルは
`components/zero/` と `lib/zero/` に置かれ、zzzUI のファイル同士でしか import しません。zzzUI は
Base UI ベース、shadcn/ui のコンポーネントは Radix ベースのことがありますが、同じプロジェクトで問題なく
共存できます。バンドルに含まれるのは実際に使ったものだけです。

**ゲーム専用ですか？** いいえ。同じスラブで、ショップ、家計簿、チームページのような普通のアプリも
作れます。[トップページ](https://zzzui.catforest.dev)と
[サンプルアプリ](https://zzzui.catforest.dev/examples)で両方の使い方を見られます。

**更新するには？** もう一度インストールしてください。`shadcn add` は指定したファイルを上書きします。
変更内容は[変更履歴](CHANGELOG.md)（英語）にまとめています。

ほかの質問は [FAQ](https://zzzui.catforest.dev/docs/faq) をご覧ください。

## 開発

```bash
pnpm install
~/github/catforest/dev start zzzUI   # 作者の環境のプロセスマネージャー。ほかの環境では pnpm dev
pnpm build          # 先に registry（public/r）と Markdown 版ドキュメントを生成
pnpm lint           # Biome
pnpm a11y           # axe で全ページを検査（デスクトップとモバイルの幅）
pnpm snapshots      # 全サンプルのビジュアルスナップショット
pnpm seo:audit      # メタデータ、サイトマップ、llms.txt、JSON-LD の検査
```

開発サーバーのポートは 4374 です。サイトは 1 つの Next.js アプリで、`/` がショーケース、`/docs` が
ドキュメント、`/studio` がローカル専用の作業台です。registry は `scripts/build-registry.mts` が、
Markdown 版ドキュメントは各ドキュメントページのソースを読む `scripts/build-llms.mts` が生成します。
計画、フェーズ、日付つきの決定事項はすべて [docs/plan.md](docs/plan.md) に、コントリビューターと
エージェント向けの規約は [AGENTS.md](AGENTS.md) にあります。

## ファンメイド作品について

zzzUI は非公式のファンメイド作品です。名前は『ゼンレスゾーンゼロ』（Zenless Zone Zero）への
オマージュですが、HoYoverse（miHoYo）および同ゲームとは一切関係がなく、公認を受けたものでもありません。
同ゲームのロゴ、フォント、アイコン、アート、テキストは使用しておらず、図形、グリフ、サンプルは
すべて zzzUI のために新しく作ったものです。非商用のオープンソースプロジェクトです。

## ライセンス

[MIT](LICENSE) © maosensen（[catforest](https://catforest.dev) 名義）
