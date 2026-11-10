/**
 * Keyboard and accessibility, per component: what each docs page shows in its "Keyboard and
 * accessibility" section (components/a11y-section.tsx renders it). Written from the component's
 * source and the Base UI part it wraps; keep it in step when a component's keys change.
 */
export type KeyRow = {
  /** Keys pressed together are joined with "+", alternatives are separate entries: ["ArrowDown", "ArrowUp"]. */
  keys: string[];
  en: string;
  zh: string;
};
export type A11yNote = { en: string; zh: string };
export type A11y = { keys: KeyRow[]; notes: A11yNote[] };

export const A11Y: Record<string, A11y> = {
  lattice: {
    keys: [],
    notes: [
      {
        en: "It is decoration: the canvas is hidden from screen readers and takes no focus. Say what it stands for in the text beside it.",
        zh: "它是装饰：画布对读屏软件隐藏，也不接收焦点。它代表的含义应写在旁边的文字里。",
      },
      {
        en: "Under reduced motion it draws one frame and holds it, and does not follow the pointer.",
        zh: "系统开启「减少动态效果」时，它只绘制一帧并保持不动，也不跟随指针。",
      },
      {
        en: "Following the pointer is an extra, never the only way to anything: nothing is revealed or triggered by it.",
        zh: "跟随指针只是点缀，不是任何功能的唯一入口：它不会显示或触发任何内容。",
      },
      {
        en: "Text over a backdrop must keep its contrast against the lit cells: fade the lattice under the text with a mask, as the first example does.",
        zh: "置于背景之上的文字要对亮起的格子保持足够的对比度：像第一个示例那样，用遮罩让文字下方的点阵变暗。",
      },
    ],
  },
  loader: {
    keys: [],
    notes: [
      {
        en: 'It renders role="status" with the accessible name "Loading"; label names what is loading.',
        zh: '它渲染为 role="status"，可访问名称为「Loading」；用 label 说明正在加载的内容。',
      },
      {
        en: "With label={null} it is hidden from screen readers: use that when the text beside it already says what is happening, so it is not announced twice.",
        zh: "传入 label={null} 时对读屏软件隐藏：旁边的文字已有说明时使用，避免重复播报。",
      },
      {
        en: "Under reduced motion it holds one frame; the status and its label still say that something is loading.",
        zh: "系统开启「减少动态效果」时停在一帧上；状态与名称仍会说明正在加载。",
      },
    ],
  },
  "accent-picker": {
    keys: [
      {
        keys: ["Enter", "Space"],
        en: "Opens the popover from the focused button and moves focus into it.",
        zh: "在聚焦的按钮上打开弹出层，并将焦点移入其中。",
      },
      {
        keys: ["ArrowRight", "ArrowDown"],
        en: "Moves to the next preset swatch and applies it, wrapping at the end.",
        zh: "移到下一个预设色块并立即应用，到末尾后回到第一个。",
      },
      {
        keys: ["ArrowLeft", "ArrowUp"],
        en: "Moves to the previous preset swatch and applies it, wrapping at the start.",
        zh: "移到上一个预设色块并立即应用，到开头后回到最后一个。",
      },
      {
        keys: ["Tab"],
        en: "Moves from the swatches to the colour well and the hex field.",
        zh: "从色块移到取色器与十六进制输入框。",
      },
      {
        keys: ["Escape"],
        en: "Closes the popover and returns focus to the button.",
        zh: "收起弹出层，焦点回到按钮。",
      },
    ],
    notes: [
      {
        en: "The button is named with the accent in use, such as Accent colour: Lime; labels.trigger rewrites it.",
        zh: "按钮的可访问名称包含当前强调色，例如「Accent colour: Lime」；可通过 labels.trigger 改写。",
      },
      {
        en: "The presets are a radio group, one stop on Tab, with each swatch named by its preset.",
        zh: "预设色块是一个单选组，在 Tab 顺序中只占一个位置，每个色块以预设名称命名。",
      },
      {
        en: "A colour too dark for ink text is refused: the hex field gets aria-invalid, and the note under it, a polite live region tied to the field by aria-describedby, says why and by how much.",
        zh: "过暗、无法承载墨黑文字的颜色不会被采用：十六进制输入框标记为 aria-invalid，下方的提示说明原因与差距；这段提示是礼貌模式的实时区域，并通过 aria-describedby 关联到输入框。",
      },
      {
        en: "Everything it says is English by default (the title, the colour well's Pick a colour, the notes); pass labels to say it in another language.",
        zh: "所有文字默认都是英文（标题、取色器的「Pick a colour」、各条提示）；传入 labels 即可换成其他语言。",
      },
    ],
  },
  "accent-switch": {
    keys: [
      {
        keys: ["ArrowRight", "ArrowDown"],
        en: "Moves to the next swatch and applies it, wrapping at the end.",
        zh: "移到下一个色块并立即应用，到末尾后回到第一个。",
      },
      {
        keys: ["ArrowLeft", "ArrowUp"],
        en: "Moves to the previous swatch and applies it, wrapping at the start.",
        zh: "移到上一个色块并立即应用，到开头后回到最后一个。",
      },
      {
        keys: ["Space"],
        en: "Applies the focused swatch.",
        zh: "应用当前聚焦的色块。",
      },
    ],
    notes: [
      {
        en: "It is a radio group named Accent colour (aria-label renames it); each swatch is a radio named by its preset.",
        zh: "它是一个名为「Accent colour」的单选组（可用 aria-label 改名），每个色块都是以预设名称命名的单选项。",
      },
      {
        en: "The row is one stop on Tab, landing on the accent in use.",
        zh: "整行在 Tab 顺序中只占一个位置，焦点落在当前使用的强调色上。",
      },
      {
        en: "The chosen swatch is framed in white with an ink gap; keyboard focus draws the yellow focus frame.",
        zh: "选中的色块带白色边框与墨黑间隙；键盘聚焦时显示黄色焦点框。",
      },
      {
        en: "The preset names are English by default; labels.names says them in another language.",
        zh: "预设名称默认为英文；可通过 labels.names 换成其他语言。",
      },
      {
        en: "While a colour of your own is in use, no swatch is checked.",
        zh: "使用自定义颜色时，没有任何色块处于选中状态。",
      },
    ],
  },
  accordion: {
    keys: [
      {
        keys: ["Tab", "Shift+Tab"],
        en: "Moves focus to the next or previous heading, and into an open section's content.",
        zh: "将焦点移到下一个或上一个标题，也会进入已展开项的内容。",
      },
      {
        keys: ["Enter", "Space"],
        en: "Opens or closes the focused section.",
        zh: "展开或收起当前聚焦的项。",
      },
    ],
    notes: [
      {
        en: "Each heading is a button inside an h3, with aria-expanded and aria-controls; an open section is a region named by its heading.",
        zh: "每个标题都是 h3 中的按钮，带有 aria-expanded 与 aria-controls；展开的项是一个 region，以对应标题作为名称。",
      },
      {
        en: "The arrow keys do not move between headings: Base UI dropped that roving focus to follow the current WAI-ARIA guidance.",
        zh: "方向键不会在标题之间移动焦点：Base UI 依照现行的 WAI-ARIA 指南取消了这种焦点漫游。",
      },
      {
        en: "Keyboard focus outlines the heading in the focus colour; without multiple, opening one section closes the others.",
        zh: "键盘聚焦的标题以焦点色描边；未设置 multiple 时，展开一项会收起其他项。",
      },
      {
        en: "With hiddenUntilFound, the browser's find in page reaches the text of closed sections and opens them.",
        zh: "设置 hiddenUntilFound 后，浏览器的页内查找可以搜到已收起项的文字，并将其展开。",
      },
      {
        en: "Under reduced motion the section appears at once and the chevron turns without a transition.",
        zh: "开启「减少动态效果」时，内容直接出现，箭头也直接翻转，不带过渡。",
      },
    ],
  },
  "alert-dialog": {
    keys: [
      {
        keys: ["Tab", "Shift+Tab"],
        en: "Moves between its answers; focus stays inside while it is open.",
        zh: "在对话框的各个按钮之间移动；打开期间焦点不会离开对话框。",
      },
      {
        keys: ["Escape"],
        en: "Closes it without taking the action.",
        zh: "关闭对话框，不执行操作。",
      },
      {
        keys: ["Enter", "Space"],
        en: "Answers with the focused button and closes it.",
        zh: "触发当前聚焦的按钮，并关闭对话框。",
      },
    ],
    notes: [
      {
        en: "The popup has role alertdialog and is always modal; a click on the dimmed page does not close it.",
        zh: "弹出层的角色是 alertdialog，并且始终为模态；点击变暗的页面不会关闭它。",
      },
      {
        en: "On open, focus moves to its first button: with AlertDialogCancel first, as in the example, the safe answer has focus.",
        zh: "打开时焦点移到第一个按钮：像示例那样把 AlertDialogCancel 放在前面，焦点就落在稳妥的选项上。",
      },
      {
        en: "On close, focus returns to the trigger.",
        zh: "关闭后焦点回到触发器。",
      },
      {
        en: "DialogTitle names it and DialogDescription describes it for screen readers: say what will happen there.",
        zh: "DialogTitle 为它提供名称，DialogDescription 为读屏软件提供说明：在这里写清将会发生什么。",
      },
      {
        en: "Under reduced motion it only fades.",
        zh: "开启「减少动态效果」时仅保留淡入淡出。",
      },
    ],
  },
  attachment: {
    keys: [
      {
        keys: ["Tab"],
        en: "Reaches the card's trigger and each of its actions.",
        zh: "依次聚焦卡片的触发器与各个操作按钮。",
      },
      {
        keys: ["Enter", "Space"],
        en: "Opens the file from the trigger, or runs the focused action.",
        zh: "在触发器上打开文件，或执行当前聚焦的操作。",
      },
    ],
    notes: [
      {
        en: "AttachmentTrigger covers the card with a button or link that has no text, so give it an aria-label such as Open crate-manifest.pdf.",
        zh: "AttachmentTrigger 是覆盖整张卡片、不含文字的按钮或链接，需要设置 aria-label，例如「Open crate-manifest.pdf」。",
      },
      {
        en: "AttachmentAction shows only an icon and needs an aria-label (Remove, Retry, Download).",
        zh: "AttachmentAction 只显示图标，需要设置 aria-label（Remove、Retry、Download）。",
      },
      {
        en: "With a trigger, keyboard focus turns the card's outline to the focus colour.",
        zh: "有触发器时，键盘聚焦会让卡片的描边变为焦点色。",
      },
      {
        en: "state is shown by colour and dimming only; say uploading or failed in AttachmentDescription for screen readers.",
        zh: "state 只通过颜色与变暗来表现；需要让读屏软件知道上传中或失败时，请写进 AttachmentDescription。",
      },
    ],
  },
  breadcrumb: {
    keys: [
      {
        keys: ["Tab"],
        en: "Moves through the links of the trail; the current page is not a link and is skipped.",
        zh: "依次经过路径中的链接；当前页不是链接，会被跳过。",
      },
    ],
    notes: [
      {
        en: "It is a nav named breadcrumb; pass aria-label to name it in another language.",
        zh: "它是名为「breadcrumb」的 nav；传入 aria-label 可换成其他语言的名称。",
      },
      {
        en: "BreadcrumbPage is marked aria-current=page.",
        zh: "BreadcrumbPage 带有 aria-current=page。",
      },
      {
        en: "The separators are hidden from screen readers.",
        zh: "分隔符对读屏软件隐藏。",
      },
      {
        en: "BreadcrumbEllipsis is read as its label (More); its dots are hidden.",
        zh: "BreadcrumbEllipsis 按其 label（默认「More」）读出，省略号图形本身对读屏软件隐藏。",
      },
      {
        en: "BreadcrumbLink is an anchor; render takes a router's link, which keeps the same focus and keys.",
        zh: "BreadcrumbLink 是一个锚点；可通过 render 换成路由库的链接，焦点与按键行为不变。",
      },
    ],
  },
  button: {
    keys: [
      {
        keys: ["Enter", "Space"],
        en: "Activates the focused button.",
        zh: "触发当前聚焦的按钮。",
      },
    ],
    notes: [
      {
        en: "It renders a native button; a disabled one is skipped by Tab unless focusableWhenDisabled is set.",
        zh: "它渲染为原生 button；禁用后不在 Tab 顺序中，除非设置 focusableWhenDisabled。",
      },
      {
        en: "Keyboard focus swaps the outline for the focus frame: yellow, with an ink gap so it shows on the accent fill too.",
        zh: "键盘聚焦时，描边换成焦点框：黄色，内有一道墨黑间隙，因此在强调色填充上同样清晰。",
      },
      {
        en: "A button that shows only an icon needs an aria-label.",
        zh: "只显示图标的按钮需要设置 aria-label。",
      },
      {
        en: "Under reduced motion there is no sheen and the press does not shrink it.",
        zh: "开启「减少动态效果」时没有高光，按下时也不会缩小。",
      },
    ],
  },
  calendar: {
    keys: [
      {
        keys: ["ArrowLeft", "ArrowRight"],
        en: "Moves focus to the previous or next day.",
        zh: "将焦点移到前一天或后一天。",
      },
      {
        keys: ["ArrowUp", "ArrowDown"],
        en: "Moves focus to the same day of the previous or next week.",
        zh: "将焦点移到上一周或下一周的同一天。",
      },
      {
        keys: ["PageUp", "PageDown"],
        en: "Moves focus to the same day of the previous or next month.",
        zh: "将焦点移到上个月或下个月的同一天。",
      },
      {
        keys: ["Shift+PageUp", "Shift+PageDown"],
        en: "Moves focus to the same day of the previous or next year.",
        zh: "将焦点移到上一年或下一年的同一天。",
      },
      {
        keys: ["Home", "End"],
        en: "Moves focus to the first or last day of the week.",
        zh: "将焦点移到本周的第一天或最后一天。",
      },
      {
        keys: ["Enter", "Space"],
        en: "Chooses the focused day.",
        zh: "选中当前聚焦的日期。",
      },
    ],
    notes: [
      {
        en: "Only one day is in the Tab order; moving past the edge of the month turns to the next or previous one.",
        zh: "Tab 顺序中只有一个日期；焦点越过月份边界时，日历随之翻到相邻的月份。",
      },
      {
        en: "Each day is a button named by its date, such as Today, 4 November 2026, Wednesday, selected; locale changes the month and weekday names, labels rewrites the rest.",
        zh: "每个日期都是按钮，以日期命名，例如「Today, 4 November 2026, Wednesday, selected」；locale 决定月份与星期的写法，其余文字可通过 labels 改写。",
      },
      {
        en: "The month buttons keep react-day-picker's names, Go to the Previous Month and Go to the Next Month, unless labels says otherwise.",
        zh: "翻月按钮沿用 react-day-picker 的名称「Go to the Previous Month」「Go to the Next Month」，可通过 labels 修改。",
      },
      {
        en: "Keyboard focus draws the focus frame on the day; the chosen day is filled with the accent and today's number is underlined.",
        zh: "键盘聚焦的日期显示焦点框；选中的日期以强调色填充，今天的数字带下划线。",
      },
    ],
  },
  carousel: {
    keys: [
      {
        keys: ["ArrowLeft", "ArrowRight"],
        en: "Moves to the previous or next slide while focus is anywhere inside the carousel.",
        zh: "焦点位于轮播内任意位置时，切换到上一张或下一张。",
      },
      {
        keys: ["Tab"],
        en: "Reaches the previous and next buttons and each dot.",
        zh: "依次聚焦上一张、下一张按钮与各个圆点。",
      },
      {
        keys: ["Enter", "Space"],
        en: "Steps from the focused button, or goes to the focused dot's slide.",
        zh: "在按钮上切换一张，或在圆点上跳到对应的那一张。",
      },
    ],
    notes: [
      {
        en: "It is a region described as a carousel, and each slide a group described as a slide; give the Carousel an aria-label.",
        zh: "它是 aria-roledescription 为 carousel 的 region，每一张都是 aria-roledescription 为 slide 的 group；请为 Carousel 设置 aria-label。",
      },
      {
        en: "The arrow keys are caught inside text fields in a slide too; with orientation vertical, ArrowUp and ArrowDown step instead.",
        zh: "方向键在幻灯片内的文本框里同样会被拦截；orientation 为 vertical 时改用上下方向键。",
      },
      {
        en: "The buttons are named Previous slide and Next slide and are disabled at the ends, which takes them out of the Tab order.",
        zh: "两个按钮名为「Previous slide」「Next slide」，到达两端时会被禁用，随之离开 Tab 顺序。",
      },
      {
        en: "Each dot is named Slide 2 of 5 and so on (label rewrites it); the current one carries aria-current.",
        zh: "每个圆点名为「Slide 2 of 5」之类（可通过 label 改写），当前一张的圆点带有 aria-current。",
      },
    ],
  },
  chart: {
    keys: [
      {
        keys: ["Tab"],
        en: "Focuses the chart.",
        zh: "聚焦图表。",
      },
      {
        keys: ["ArrowLeft", "ArrowRight"],
        en: "Moves the tooltip to the previous or next data point.",
        zh: "将提示框移到上一个或下一个数据点。",
      },
      {
        keys: ["Enter"],
        en: "Shows or hides the tooltip at the current point.",
        zh: "在当前数据点显示或隐藏提示框。",
      },
    ],
    notes: [
      {
        en: "Recharts' accessibilityLayer is on by default: the chart's surface takes focus with role application, and its tooltip follows the keyboard.",
        zh: "Recharts 的 accessibilityLayer 默认开启：图表画布可获得焦点，角色为 application，提示框随键盘移动。",
      },
      {
        en: "Keyboard focus draws the focus outline around the chart, and around a pie.",
        zh: "键盘聚焦时，图表外围显示焦点描边，饼图也是如此。",
      },
      {
        en: "Give the chart a name with Recharts' title prop or an aria-label, and the figures in words or a table for those who cannot see it.",
        zh: "通过 Recharts 的 title 属性或 aria-label 为图表命名；看不到图表的人需要文字或表格形式的数据。",
      },
      {
        en: "Under reduced motion the chart is drawn at once.",
        zh: "开启「减少动态效果」时，图表直接绘制完成。",
      },
    ],
  },
  checkbox: {
    keys: [
      {
        keys: ["Space"],
        en: "Checks or unchecks the focused box.",
        zh: "勾选或取消勾选当前聚焦的复选框。",
      },
      {
        keys: ["Enter"],
        en: "Does not toggle it; inside a form, it submits the form.",
        zh: "不会切换勾选状态；位于表单中时会提交表单。",
      },
    ],
    notes: [
      {
        en: "It has role checkbox with aria-checked, which is mixed while indeterminate; a hidden input carries its value for forms.",
        zh: "它的角色是 checkbox，带有 aria-checked，半选时为 mixed；表单的值由一个隐藏的 input 提交。",
      },
      {
        en: "Name it by putting it in a label with its text, with a FieldLabel, or with aria-label.",
        zh: "将它与文字一起放入 label、使用 FieldLabel，或设置 aria-label，为它提供名称。",
      },
      {
        en: "Keyboard focus draws the focus frame; inside an invalid Field, or with aria-invalid, the outline turns red.",
        zh: "键盘聚焦时显示焦点框；位于无效的 Field 中或设置了 aria-invalid 时，描边变为红色。",
      },
    ],
  },
  "code-block": {
    keys: [
      {
        keys: ["Tab"],
        en: "Focuses the code well, and the copy button and other actions.",
        zh: "聚焦代码区域，以及复制按钮等操作。",
      },
      {
        keys: ["ArrowLeft", "ArrowRight"],
        en: "Scrolls the focused code sideways when a line is too long.",
        zh: "代码行过长时，横向滚动当前聚焦的代码区域。",
      },
    ],
    notes: [
      {
        en: "The code well is focusable so a long line can be scrolled from the keyboard; focus turns the block's border yellow.",
        zh: "代码区域可获得焦点，便于用键盘滚动过长的行；聚焦时整块的边框变为黄色。",
      },
      {
        en: "Without a header, the actions appear when the block is pointed at or anything in it has focus, and always on a touch screen.",
        zh: "没有标题栏时，操作按钮在指针指向 CodeBlock 或其中元素获得焦点时出现，触屏设备上始终显示。",
      },
      {
        en: "The copy button is named Copy, then Copied for two seconds, and a polite live region says Copied; labels renames both.",
        zh: "复制按钮名为「Copy」，复制后两秒内为「Copied」，同时由礼貌模式的实时区域读出「Copied」；两者都可通过 labels 改名。",
      },
    ],
  },
  collapsible: {
    keys: [
      {
        keys: ["Enter", "Space"],
        en: "Opens or closes the panel from the focused trigger.",
        zh: "在聚焦的触发器上展开或收起面板。",
      },
    ],
    notes: [
      {
        en: "The trigger carries aria-expanded and, while open, aria-controls pointing at the panel.",
        zh: "触发器带有 aria-expanded，展开时还会通过 aria-controls 指向面板。",
      },
      {
        en: "The trigger brings no look of its own; render it as a Button so it gets the focus frame.",
        zh: "触发器本身没有样式；通过 render 换成 Button，才会显示焦点框。",
      },
      {
        en: "With hiddenUntilFound on the panel, the browser's find in page reaches its text and opens it.",
        zh: "为面板设置 hiddenUntilFound 后，浏览器的页内查找可以搜到其中的文字并将其展开。",
      },
      {
        en: "Under reduced motion the panel appears without unfolding.",
        zh: "开启「减少动态效果」时，面板直接出现，不带展开动画。",
      },
    ],
  },
  combobox: {
    keys: [
      {
        keys: ["ArrowDown", "ArrowUp"],
        en: "Opens the list, or moves the highlight to the next or previous row; past either end it returns to the text.",
        zh: "打开列表，或将高亮移到下一行、上一行；越过两端时高亮回到输入框。",
      },
      {
        keys: ["Enter"],
        en: "Chooses the highlighted row; with nothing highlighted, closes the list.",
        zh: "选中高亮的行；没有高亮行时收起列表。",
      },
      {
        keys: ["Escape"],
        en: "Closes the list; pressed again with the list closed, clears the text and the choice.",
        zh: "收起列表；列表已收起时再按一次，清空文字与已选项。",
      },
      {
        keys: ["Backspace"],
        en: "With multiple, at the start of empty text, takes out the last chip.",
        zh: "设置 multiple 且文字为空时，移除最后一个已选项。",
      },
      {
        keys: ["ArrowLeft", "ArrowRight"],
        en: "With multiple, ArrowLeft at the start of the text moves to the chips, and both move between them.",
        zh: "设置 multiple 时，在文字开头按左方向键可移到已选项上，左右方向键在已选项之间移动。",
      },
      {
        keys: ["Delete"],
        en: "On a focused chip, takes it out (Backspace does too).",
        zh: "在聚焦的已选项上将其移除（Backspace 同理）。",
      },
    ],
    notes: [
      {
        en: "Focus stays in the input, which has role combobox; the highlighted row of the listbox is announced through aria-activedescendant.",
        zh: "焦点始终留在输入框上，其角色为 combobox；列表中的高亮行通过 aria-activedescendant 告知读屏软件。",
      },
      {
        en: "Name the input with a FieldLabel inside a Field, or with aria-label.",
        zh: "在 Field 中用 FieldLabel 为输入框命名，或设置 aria-label。",
      },
      {
        en: "The two small buttons are named Clear and Show suggestions (labels renames them); each chip's remove button is named Remove (removeLabel).",
        zh: "两个小按钮名为「Clear」「Show suggestions」（可通过 labels 改名）；已选项的移除按钮名为「Remove」（removeLabel）。",
      },
      {
        en: "ComboboxEmpty is a polite status region, so its message is heard when nothing matches.",
        zh: "ComboboxEmpty 是礼貌模式的状态区域，没有匹配项时会读出其中的提示。",
      },
      {
        en: "Under reduced motion the list only fades.",
        zh: "开启「减少动态效果」时，列表仅保留淡入淡出。",
      },
    ],
  },
  command: {
    keys: [
      {
        keys: ["ArrowDown", "ArrowUp"],
        en: "Moves the highlight to the next or previous item, wrapping at the ends.",
        zh: "将高亮移到下一项或上一项，到达一端后从另一端继续。",
      },
      {
        keys: ["Enter"],
        en: "Runs the highlighted item.",
        zh: "执行高亮的项。",
      },
      {
        keys: ["Escape"],
        en: "In a CommandDialog, closes the palette and returns focus.",
        zh: "在 CommandDialog 中关闭面板，焦点回到原处。",
      },
    ],
    notes: [
      {
        en: "Typing narrows the list, and the first match is always highlighted, so Enter runs it straight away.",
        zh: "输入文字会筛选列表，第一个匹配项始终高亮，因此输入后直接按 Enter 即可执行。",
      },
      {
        en: "Focus stays in the search field; the highlighted item is announced through aria-activedescendant.",
        zh: "焦点始终留在搜索框上；高亮的项通过 aria-activedescendant 告知读屏软件。",
      },
      {
        en: "CommandDialog is a modal dialog named Command palette (title renames it); focus moves to the search when it opens.",
        zh: "CommandDialog 是名为「Command palette」的模态对话框（可通过 title 改名）；打开时焦点移到搜索框。",
      },
      {
        en: "CommandEmpty is a polite status region; the ⌘K shortcut is yours to wire, and CommandShortcut only shows keys.",
        zh: "CommandEmpty 是礼貌模式的状态区域；⌘K 快捷键需要自行绑定，CommandShortcut 只负责显示按键。",
      },
    ],
  },
  "context-menu": {
    keys: [
      {
        keys: ["Shift+F10", "ContextMenu"],
        en: "Opens the menu from an element focused inside the area, where the system sends a context-menu event for these keys.",
        zh: "焦点位于区域内的元素上时打开菜单；前提是系统会为这两个键发出 contextmenu 事件。",
      },
      {
        keys: ["ArrowDown", "ArrowUp"],
        en: "Moves the highlight to the next or previous row, wrapping at the ends.",
        zh: "将高亮移到下一行或上一行，到达一端后从另一端继续。",
      },
      {
        keys: ["Home", "End"],
        en: "Moves the highlight to the first or last row.",
        zh: "将高亮移到第一行或最后一行。",
      },
      {
        keys: ["Enter", "Space"],
        en: "Activates the highlighted row.",
        zh: "执行高亮行的操作。",
      },
      {
        keys: ["ArrowRight", "ArrowLeft"],
        en: "Opens a row's submenu, or closes the submenu and returns to its row.",
        zh: "打开该行的子菜单，或收起子菜单并回到所属行。",
      },
      {
        keys: ["Escape"],
        en: "Closes the menu, or only the submenu inside it.",
        zh: "收起菜单；在子菜单中只收起该子菜单。",
      },
    ],
    notes: [
      {
        en: "From a pointer it opens where you right-click, or after a 500 ms press on a touch screen.",
        zh: "用指针时在右键点击的位置打开，触屏设备上长按 500 ms 后打开。",
      },
      {
        en: "Not every system sends those keys (macOS does not), so offer the same actions in a visible control too.",
        zh: "并非所有系统都会发出这两个键的事件（macOS 不会），因此请在可见的控件中提供同样的操作。",
      },
      {
        en: "While it is open, focus stays in the menu; typing a letter jumps to the matching row.",
        zh: "打开期间焦点留在菜单内；输入字母可跳到匹配的行。",
      },
      {
        en: "Its rows, submenus and their roles are the Dropdown menu's.",
        zh: "行、子菜单及其角色都与 Dropdown menu 相同。",
      },
    ],
  },
  "cut-in": {
    keys: [
      {
        keys: ["Escape"],
        en: "Closes the cut-in, wherever focus is on the page.",
        zh: "无论焦点在页面何处，都会关闭横幅。",
      },
    ],
    notes: [
      {
        en: "It does not take focus or block the page: focus stays where it was, before and after.",
        zh: "它不会抢占焦点，也不会遮挡页面的操作：出现前后焦点都留在原处。",
      },
      {
        en: "It is a polite status region (role status), so its text is read without interrupting.",
        zh: "它是礼貌模式的状态区域（role 为 status），读屏软件会在不打断当前朗读的情况下读出其中的文字。",
      },
      {
        en: "It closes by itself after duration (2400 ms by default; 0 keeps it), or on a click outside it.",
        zh: "到达 duration 后自动关闭（默认 2400 ms；设为 0 则一直保留），点击其外部也会关闭。",
      },
      {
        en: "Under reduced motion it appears and goes without the wipe or the glitch.",
        zh: "开启「减少动态效果」时，横幅直接出现和消失，没有擦除与故障效果。",
      },
    ],
  },
  dialog: {
    keys: [
      {
        keys: ["Tab", "Shift+Tab"],
        en: "Moves through the dialog's controls; focus stays inside while it is open.",
        zh: "在对话框内的控件之间移动；打开期间焦点不会离开对话框。",
      },
      {
        keys: ["Escape"],
        en: "Closes the dialog.",
        zh: "关闭对话框。",
      },
    ],
    notes: [
      {
        en: "The popup has role dialog, named by DialogTitle and described by DialogDescription; give every dialog a title.",
        zh: "弹出层的角色是 dialog，由 DialogTitle 提供名称、DialogDescription 提供说明；每个对话框都应有标题。",
      },
      {
        en: "On open, focus moves to the first control inside (to the popup itself when opened by touch); on close it returns to the trigger.",
        zh: "打开时焦点移到其中第一个控件（通过触摸打开时移到弹出层本身）；关闭后回到触发器。",
      },
      {
        en: "It is modal: the page behind does not scroll or take clicks, and a click on the dimmed page closes the dialog.",
        zh: "它是模态的：背后的页面不能滚动、不响应点击，点击变暗的页面即可关闭对话框。",
      },
      {
        en: "The corner close button is named Close; closeLabel renames it, showClose false removes it.",
        zh: "角落的关闭按钮名为「Close」；closeLabel 可为它改名，showClose 设为 false 则将其移除。",
      },
      {
        en: "Under reduced motion it only fades.",
        zh: "开启「减少动态效果」时仅保留淡入淡出。",
      },
    ],
  },
  dialogue: {
    keys: [
      {
        keys: ["Enter", "Space"],
        en: "While the line is being typed, shows the rest at once, from anywhere in the box.",
        zh: "台词逐字显示期间，焦点位于对话框内任意位置时，立即显示整句。",
      },
      {
        keys: ["1–9"],
        en: "Picks the reply with that number, once the line is whole and while focus is in the box.",
        zh: "整句显示完毕、焦点位于对话框内时，选择对应编号的回复。",
      },
      {
        keys: ["Tab"],
        en: "Moves to Continue and to each reply.",
        zh: "依次聚焦「Continue」与各条回复。",
      },
    ],
    notes: [
      {
        en: "Screen readers hear each whole line once, from a polite live region, never the typing.",
        zh: "台词通过礼貌模式的实时区域读出：每句只完整读一次，不会读出逐字显示的过程。",
      },
      {
        en: "Give the Dialogue an aria-label, such as Conversation, so the box is named.",
        zh: "为 Dialogue 设置 aria-label（例如「Conversation」），为对话框提供名称。",
      },
      {
        en: "Each reply is a button carrying its number in aria-keyshortcuts; the number keys pick the enabled replies in order.",
        zh: "每条回复都是按钮，aria-keyshortcuts 中写明其编号；数字键按顺序对应可用的回复。",
      },
      {
        en: "Under reduced motion the line appears whole.",
        zh: "开启「减少动态效果」时，台词整句直接出现。",
      },
    ],
  },
  drawer: {
    keys: [
      {
        keys: ["Tab", "Shift+Tab"],
        en: "Moves through its controls; focus stays inside while it is open.",
        zh: "在其中的控件之间移动；打开期间焦点不会离开抽屉。",
      },
      {
        keys: ["Escape"],
        en: "Closes the drawer.",
        zh: "关闭抽屉。",
      },
    ],
    notes: [
      {
        en: "It is a modal dialog: focus moves to its first control on open and returns to the trigger on close.",
        zh: "它是模态对话框：打开时焦点移到其中第一个控件，关闭后回到触发器。",
      },
      {
        en: "It has no close button of its own; put a DrawerClose in it so it can be closed without a swipe, also by screen-reader users on a touch screen.",
        zh: "它本身没有关闭按钮；请放入 DrawerClose，这样无需滑动也能关闭，触屏设备上使用读屏软件的人也能关闭它。",
      },
      {
        en: "DrawerTitle names it and DrawerDescription describes it for screen readers.",
        zh: "DrawerTitle 为它提供名称，DrawerDescription 为读屏软件提供说明。",
      },
      {
        en: "Under reduced motion it fades instead of sliding in.",
        zh: "开启「减少动态效果」时以淡入淡出代替滑入。",
      },
    ],
  },
  "dropdown-menu": {
    keys: [
      {
        keys: ["Enter", "Space", "ArrowDown"],
        en: "Opens the menu from the focused trigger and highlights its first row.",
        zh: "在聚焦的触发器上打开菜单，并高亮第一行。",
      },
      {
        keys: ["ArrowUp"],
        en: "Opens the menu from the trigger and highlights its last row.",
        zh: "在触发器上打开菜单，并高亮最后一行。",
      },
      {
        keys: ["ArrowDown", "ArrowUp"],
        en: "Moves the highlight to the next or previous row, wrapping at the ends.",
        zh: "将高亮移到下一行或上一行，到达一端后从另一端继续。",
      },
      {
        keys: ["Home", "End"],
        en: "Moves the highlight to the first or last row.",
        zh: "将高亮移到第一行或最后一行。",
      },
      {
        keys: ["Enter", "Space"],
        en: "Activates the highlighted row.",
        zh: "执行高亮行的操作。",
      },
      {
        keys: ["ArrowRight", "ArrowLeft"],
        en: "Opens a row's submenu, or closes the submenu and returns to its row.",
        zh: "打开该行的子菜单，或收起子菜单并回到所属行。",
      },
      {
        keys: ["Escape"],
        en: "Closes the menu and returns focus to the trigger; in a submenu, closes only that submenu.",
        zh: "收起菜单，焦点回到触发器；在子菜单中只收起该子菜单。",
      },
      {
        keys: ["Tab"],
        en: "Closes the menu and moves focus on.",
        zh: "收起菜单，焦点移到下一个元素。",
      },
    ],
    notes: [
      {
        en: "The trigger has aria-haspopup=menu and aria-expanded; rows have the menuitem, menuitemcheckbox or menuitemradio role.",
        zh: "触发器带有 aria-haspopup=menu 与 aria-expanded；各行的角色为 menuitem、menuitemcheckbox 或 menuitemradio。",
      },
      {
        en: "Typing a letter jumps to the matching row; the highlighted row fills with the accent, from the keyboard and the pointer alike.",
        zh: "输入字母可跳到匹配的行；无论用键盘还是指针，高亮的行都以强调色填充。",
      },
      {
        en: "A plain row closes the menu when chosen; checkbox and radio rows keep it open.",
        zh: "普通行执行后收起菜单；复选行与单选行执行后菜单保持打开。",
      },
      {
        en: "DropdownMenuShortcut only shows a key: binding it is yours, and its text is read as part of the row.",
        zh: "DropdownMenuShortcut 只负责显示按键：绑定需要自行完成，其文字会作为该行名称的一部分被读出。",
      },
      {
        en: "Under reduced motion the menu only fades.",
        zh: "开启「减少动态效果」时，菜单仅保留淡入淡出。",
      },
    ],
  },
  field: {
    keys: [],
    notes: [
      {
        en: "FieldLabel is a label for the control inside the Field: clicking it focuses the control, and screen readers read it as the control's name.",
        zh: "FieldLabel 是 Field 内控件的 label：点击它会聚焦控件，读屏软件也会把它读作控件的名称。",
      },
      {
        en: "FieldDescription and FieldError are tied to the control with aria-describedby, so they are read when it is focused.",
        zh: "FieldDescription 与 FieldError 通过 aria-describedby 关联到控件，控件获得焦点时会被读出。",
      },
      {
        en: "When the Field is invalid, the control gets aria-invalid and its outline turns red along with the label.",
        zh: "Field 无效时，控件带上 aria-invalid，描边与标签一同变为红色。",
      },
      {
        en: "FieldError is not a live region: it is heard when focus reaches the field, as Form does by moving focus to the first invalid one.",
        zh: "FieldError 不是实时区域：焦点到达该字段时才会被读出，Form 在提交时会把焦点移到第一个无效字段。",
      },
    ],
  },
  form: {
    keys: [
      {
        keys: ["Enter"],
        en: "In a text field, submits the form, as in any form.",
        zh: "在文本框中提交表单，与普通表单相同。",
      },
    ],
    notes: [
      {
        en: "On submit, Form runs every Field's validation and moves focus to the first invalid control; errors handed back in errors do the same.",
        zh: "提交时，Form 会运行所有 Field 的校验，并把焦点移到第一个无效的控件；通过 errors 传回的错误也会这样处理。",
      },
      {
        en: "Fieldset is a fieldset named by its FieldsetLegend; disabling it disables every control inside.",
        zh: "Fieldset 是一个以 FieldsetLegend 命名的 fieldset；禁用它会同时禁用其中的所有控件。",
      },
      {
        en: "Each Field's label, description and error reach screen readers through the control, as described on the Field page.",
        zh: "每个 Field 的标签、说明与错误信息都通过控件传达给读屏软件，详见 Field 页面。",
      },
    ],
  },
  "hold-button": {
    keys: [
      {
        keys: ["Enter", "Space"],
        en: "Held, runs the fill; let go before it is full and the fill drains back.",
        zh: "按住时填充条增长；填满前松开，填充条随之缩短。",
      },
    ],
    notes: [
      {
        en: "onConfirm fires only when the fill is full, after duration (1200 ms by default); a key repeat does not restart it, and the pointer leaving the button cancels the hold.",
        zh: "只有填充条填满（经过 duration，默认 1200 ms）时才会触发 onConfirm；按键自动重复不会重新开始计时，指针移出按钮会取消按住。",
      },
      {
        en: "With hotkey, holding that key anywhere on the page does the same, except while typing in a field; the window losing focus cancels it.",
        zh: "设置 hotkey 后，在页面任意位置按住该键效果相同，正在文本框中输入时除外；窗口失去焦点会取消按住。",
      },
      {
        en: "Screen readers hear Press and hold (or Press and hold, or hold X) as its description; pass aria-description to say it in another language.",
        zh: "读屏软件会把「Press and hold」（设置 hotkey 时为「Press and hold, or hold X」）作为说明读出；传入 aria-description 可换成其他语言。",
      },
      {
        en: "Its focus frame is Button's; the fill keeps its pace under reduced motion, since it shows how long to hold.",
        zh: "焦点框与 Button 相同；开启「减少动态效果」时填充速度不变，因为它表示需要按住多久。",
      },
    ],
  },
  "hover-card": {
    keys: [
      {
        keys: ["Tab"],
        en: "Focusing the link shows the card after the delay (600 ms); moving focus away hides it.",
        zh: "链接获得焦点约 600 ms 后显示卡片，焦点离开后收起。",
      },
      {
        keys: ["Escape"],
        en: "Closes the card.",
        zh: "收起卡片。",
      },
    ],
    notes: [
      {
        en: "Focus never moves into the card, so nothing inside it can be reached from the keyboard: keep anything needed on the page or in a Popover.",
        zh: "焦点不会移入卡片，其中的内容无法通过键盘到达：需要用到的内容请放在页面上或 Popover 中。",
      },
      {
        en: "The card has no role and is not tied to the link for screen readers, so the link's own text must say where it goes.",
        zh: "卡片没有角色，读屏软件也无从得知它与链接的关联，因此链接本身的文字必须说明它指向哪里。",
      },
      {
        en: "The trigger is an anchor: give it an href so it is focusable.",
        zh: "触发器是一个锚点：设置 href 后才能获得焦点。",
      },
      {
        en: "Under reduced motion it only fades.",
        zh: "开启「减少动态效果」时仅保留淡入淡出。",
      },
    ],
  },
  input: {
    keys: [
      {
        keys: ["Tab"],
        en: "Moves between the text and any InputAction in the well, in the order they sit.",
        zh: "按排列顺序在文本框与凹槽中的 InputAction 之间移动。",
      },
    ],
    notes: [
      {
        en: "Every prop but className goes to the input itself, so id, aria-label, aria-describedby and aria-invalid land on the text field.",
        zh: "除 className 外的属性都会传给 input 本身，因此 id、aria-label、aria-describedby 与 aria-invalid 都作用在文本框上。",
      },
      {
        en: "Inside a Field, the FieldLabel names it and the Field's validation sets aria-invalid; outside one, name it with a label or aria-label.",
        zh: "在 Field 中由 FieldLabel 为它命名，aria-invalid 由 Field 的校验设置；不在 Field 中时，请用 label 或 aria-label 命名。",
      },
      {
        en: "The well shows the focus frame while the input, or an InputAction in it, has keyboard focus.",
        zh: "输入框或其中的 InputAction 获得键盘焦点时，凹槽显示焦点框。",
      },
      {
        en: "An InputAction shows only an icon, so it needs an aria-label (Clear, Show password).",
        zh: "InputAction 只显示图标，需要设置 aria-label（Clear、Show password）。",
      },
    ],
  },
  "input-group": {
    keys: [
      {
        keys: ["Tab"],
        en: "Moves between the input and the buttons in its addons, in the order they sit.",
        zh: "按排列顺序在输入框与附加区中的按钮之间移动。",
      },
    ],
    notes: [
      {
        en: "InputGroup has role group; the focus frame shows on the well while anything inside it has keyboard focus.",
        zh: "InputGroup 的角色是 group；其中任何元素获得键盘焦点时，凹槽都会显示焦点框。",
      },
      {
        en: "Text in an addon is not the input's label: name the input with a FieldLabel or aria-label.",
        zh: "附加区中的文字不是输入框的标签：请用 FieldLabel 或 aria-label 为输入框命名。",
      },
      {
        en: "An InputGroupButton that shows only an icon needs an aria-label.",
        zh: "只显示图标的 InputGroupButton 需要设置 aria-label。",
      },
    ],
  },
  "input-otp": {
    keys: [
      {
        keys: ["ArrowLeft", "ArrowRight"],
        en: "Moves to the previous or next cell.",
        zh: "移到上一格或下一格。",
      },
      {
        keys: ["Home", "ArrowUp"],
        en: "Moves to the first cell.",
        zh: "移到第一格。",
      },
      {
        keys: ["End", "ArrowDown"],
        en: "Moves to the cell after the last character typed.",
        zh: "移到已输入字符之后的那一格。",
      },
      {
        keys: ["Backspace"],
        en: "Clears the cell and moves back; in an empty cell, clears the one before.",
        zh: "清除当前格并后退一格；当前格为空时清除前一格。",
      },
      {
        keys: ["Delete"],
        en: "Removes the character in the cell.",
        zh: "删除当前格中的字符。",
      },
      {
        keys: ["Control+Backspace", "Meta+Backspace"],
        en: "Clears the whole code.",
        zh: "清空整个验证码。",
      },
    ],
    notes: [
      {
        en: "Only one cell is in the Tab order, so Tab enters and leaves the code in one step.",
        zh: "Tab 顺序中只有一格，因此按一次 Tab 即可进入或离开整个验证码。",
      },
      {
        en: "Name it with a FieldLabel inside a Field, or a label pointing at its id: the first cell takes that name, the others are named Character 2 of 6 and so on, which label rewrites.",
        zh: "在 Field 中用 FieldLabel 命名，或用指向其 id 的 label 命名：第一格使用这个名称，其余各格名为「Character 2 of 6」之类，可通过 label 改写。",
      },
      {
        en: "The first cell carries autocomplete one-time-code, so a phone can offer a code it received; pasting fills the row.",
        zh: "第一格带有 autocomplete=one-time-code，手机可以直接填入收到的验证码；粘贴会填满整行。",
      },
      {
        en: "The cell being typed in draws the focus frame; inside an invalid Field the cells outline in red.",
        zh: "正在输入的格子显示焦点框；位于无效的 Field 中时，各格描边变为红色。",
      },
    ],
  },
  inventory: {
    keys: [
      {
        keys: ["ArrowLeft", "ArrowRight"],
        en: "Moves to the previous or next slot, running on into the next row.",
        zh: "移到上一格或下一格，行末之后接着进入下一行。",
      },
      {
        keys: ["ArrowUp", "ArrowDown"],
        en: "Moves to the slot above or below.",
        zh: "移到上方或下方的格子。",
      },
      {
        keys: ["Home", "End"],
        en: "Moves to the first or last slot in the row.",
        zh: "移到本行的第一格或最后一格。",
      },
      {
        keys: ["Control+Home", "Control+End"],
        en: "Moves to the first or last slot in the bag.",
        zh: "移到整个物品栏的第一格或最后一格。",
      },
      {
        keys: ["Enter", "Space"],
        en: "Presses the focused slot.",
        zh: "按下当前聚焦的格子。",
      },
    ],
    notes: [
      {
        en: "The bag is one stop on Tab: focus comes back to the slot last reached with the arrow keys, else the selected one, else the first.",
        zh: "整个物品栏在 Tab 顺序中只占一个位置：焦点回到上次用方向键到达的格子；没有时落在选中的格子上，再没有则落在第一格。",
      },
      {
        en: "The arrow keys stop at the first and last slot; they do not wrap.",
        zh: "方向键在第一格与最后一格处停止，不会循环。",
      },
      {
        en: "Each slot is a button and selected sets aria-pressed; give each an aria-label saying what it holds, and the bag (role group) a name.",
        zh: "每个格子都是按钮，selected 会设置 aria-pressed；请为每个格子设置说明所装物品的 aria-label，并为物品栏（role 为 group）命名。",
      },
      {
        en: "Keyboard focus draws the yellow focus frame; the selected slot is framed in the accent.",
        zh: "键盘聚焦时显示黄色焦点框；选中的格子以强调色框住。",
      },
    ],
  },
  menubar: {
    keys: [
      {
        keys: ["ArrowLeft", "ArrowRight"],
        en: "Moves to the previous or next menu in the bar, wrapping at the ends; with a menu open, opens that one instead.",
        zh: "移到菜单栏中的上一个或下一个菜单，到达一端后从另一端继续；已有菜单打开时，改为打开相邻的菜单。",
      },
      {
        keys: ["Home", "End"],
        en: "Moves to the first or last menu in the bar.",
        zh: "移到菜单栏中的第一个或最后一个菜单。",
      },
      {
        keys: ["Enter", "Space", "ArrowDown"],
        en: "Opens the focused menu and highlights its first row.",
        zh: "打开当前聚焦的菜单，并高亮第一行。",
      },
      {
        keys: ["Escape"],
        en: "Closes the menu and returns focus to its name in the bar.",
        zh: "收起菜单，焦点回到菜单栏中的菜单名称。",
      },
    ],
    notes: [
      {
        en: "The bar has role menubar and is one stop on Tab.",
        zh: "菜单栏的角色是 menubar，在 Tab 顺序中只占一个位置。",
      },
      {
        en: "Inside an open menu the keys are the Dropdown menu's: the arrows move the highlight, typing jumps to a row, Enter or Space activates it.",
        zh: "打开的菜单内按键与 Dropdown menu 相同：方向键移动高亮，输入字母跳到匹配的行，Enter 或空格键执行。",
      },
      {
        en: "Once one menu is open, pointing at another name opens that one.",
        zh: "已有菜单打开时，指向另一个菜单名称即可打开它。",
      },
      {
        en: "Under reduced motion the menus only fade.",
        zh: "开启「减少动态效果」时，菜单仅保留淡入淡出。",
      },
    ],
  },
  "message-scroller": {
    keys: [
      {
        keys: ["Tab"],
        en: "Focuses the scrolling column, then the button back to the newest turn when it shows.",
        zh: "先聚焦滚动区域；跳到最新消息的按钮出现时，再聚焦该按钮。",
      },
      {
        keys: ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"],
        en: "Scroll the focused column; scrolling away from the newest turn stops it following new ones.",
        zh: "滚动当前聚焦的区域；离开最新消息后，区域不再跟随新消息滚动。",
      },
    ],
    notes: [
      {
        en: "The viewport is a focusable region named Messages (aria-label renames it); its content has role log, so new turns are read politely as they arrive.",
        zh: "可滚动区域是一个名为「Messages」、可获得焦点的 region（可用 aria-label 改名）；其内容的角色为 log，新消息到达时以礼貌模式读出。",
      },
      {
        en: "The button is named Scroll to the newest (or Scroll to the start); label renames it, and it shows only when away from that end.",
        zh: "按钮名为「Scroll to the newest」（或「Scroll to the start」），可通过 label 改名；只有离开那一端时才会出现。",
      },
      {
        en: "Keyboard focus draws the focus outline inside the viewport.",
        zh: "键盘聚焦时，区域内侧显示焦点描边。",
      },
    ],
  },
  "native-select": {
    keys: [],
    notes: [
      {
        en: "It is the browser's own select, so its keys, its list and what screen readers say are the platform's.",
        zh: "它是浏览器原生的 select，按键、选项列表与读屏软件的朗读方式都由平台决定。",
      },
      {
        en: "Inside a Field it is the Field's control: the FieldLabel names it; outside one, give it a label or aria-label.",
        zh: "在 Field 中它就是 Field 的控件，由 FieldLabel 命名；不在 Field 中时，请用 label 或 aria-label 命名。",
      },
      {
        en: "The well shows the focus frame while the select has keyboard focus; the chevron is decoration.",
        zh: "select 获得键盘焦点时，凹槽显示焦点框；箭头只是装饰。",
      },
    ],
  },
  "navigation-menu": {
    keys: [
      {
        keys: ["ArrowLeft", "ArrowRight"],
        en: "Moves focus along the row of menus and links, stopping at the ends.",
        zh: "在一排菜单与链接之间移动焦点，到达两端时停止。",
      },
      {
        keys: ["ArrowDown"],
        en: "Opens the focused menu's panel.",
        zh: "打开当前聚焦菜单的面板。",
      },
      {
        keys: ["Enter", "Space"],
        en: "Opens or closes the focused menu's panel.",
        zh: "打开或收起当前聚焦菜单的面板。",
      },
      {
        keys: ["Tab"],
        en: "From an open menu, moves focus into its panel, then on along the row.",
        zh: "菜单打开时，焦点先移入其面板，再继续移到这一排中的下一项。",
      },
      {
        keys: ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"],
        en: "Inside a panel, move between its links.",
        zh: "在面板内的链接之间移动。",
      },
      {
        keys: ["Escape"],
        en: "Closes the open panel.",
        zh: "收起打开的面板。",
      },
    ],
    notes: [
      {
        en: "Each menu's trigger is a button with aria-expanded; the links are anchors, and NavigationMenuLink's active marks the current page with aria-current=page.",
        zh: "每个菜单的触发器都是带 aria-expanded 的按钮；链接是锚点，NavigationMenuLink 设置 active 后会以 aria-current=page 标出当前页。",
      },
      {
        en: "Panels also open on hover, after 50 ms.",
        zh: "指针悬停 50 ms 后也会打开面板。",
      },
      {
        en: "Under reduced motion the panel's contents do not slide across when you move from one menu to the next.",
        zh: "开启「减少动态效果」后，在菜单之间切换时，面板内容不再横向滑动。",
      },
    ],
  },
  pagination: {
    keys: [
      {
        keys: ["Tab"],
        en: "Moves through the page links.",
        zh: "依次经过各个页码链接。",
      },
      {
        keys: ["Enter"],
        en: "Follows the focused link.",
        zh: "打开当前聚焦的链接。",
      },
    ],
    notes: [
      {
        en: "It is a nav named pagination; pass aria-label to name it in another language.",
        zh: "它是名为「pagination」的 nav；传入 aria-label 可换成其他语言的名称。",
      },
      {
        en: "The current page carries aria-current=page and is filled with the accent.",
        zh: "当前页带有 aria-current=page，并以强调色填充。",
      },
      {
        en: "PaginationEllipsis is read as its label (More pages); its dots are hidden.",
        zh: "PaginationEllipsis 按其 label（默认「More pages」）读出，省略号图形本身对读屏软件隐藏。",
      },
      {
        en: "Previous and next are named Go to previous page and Go to next page (aria-label renames them); their word hides on a phone, but the name stays.",
        zh: "上一页、下一页名为「Go to previous page」「Go to next page」（可用 aria-label 改名）；手机上隐藏文字，名称不变。",
      },
      {
        en: "Keyboard focus draws the focus frame on each link, as on a Button.",
        zh: "键盘聚焦的链接显示焦点框，与 Button 相同。",
      },
    ],
  },
  popover: {
    keys: [
      {
        keys: ["Enter", "Space"],
        en: "Opens or closes the popover from the focused trigger.",
        zh: "在聚焦的触发器上打开或收起弹出层。",
      },
      {
        keys: ["Tab"],
        en: "Moves through what is inside; past the last control, focus moves on after the trigger and the popover closes.",
        zh: "在其中的内容之间移动；越过最后一个控件后，焦点移到触发器之后的元素，弹出层随之收起。",
      },
      {
        keys: ["Escape"],
        en: "Closes it and returns focus to the trigger.",
        zh: "收起弹出层，焦点回到触发器。",
      },
    ],
    notes: [
      {
        en: "The popup has role dialog, named by PopoverTitle and described by PopoverDescription; the trigger has aria-haspopup=dialog and aria-expanded.",
        zh: "弹出层的角色是 dialog，由 PopoverTitle 提供名称、PopoverDescription 提供说明；触发器带有 aria-haspopup=dialog 与 aria-expanded。",
      },
      {
        en: "On open, focus moves to the first control inside (to the popup itself when opened by touch).",
        zh: "打开时焦点移到其中第一个控件（通过触摸打开时移到弹出层本身）。",
      },
      {
        en: "It is not modal: the page stays usable, and a click outside closes it.",
        zh: "它不是模态的：页面仍可操作，点击外部即可收起。",
      },
      {
        en: "Under reduced motion it only fades.",
        zh: "开启「减少动态效果」时仅保留淡入淡出。",
      },
    ],
  },
  questionnaire: {
    keys: [
      {
        keys: ["ArrowDown", "ArrowUp"],
        en: "Moves to the next or previous answer of the question, wrapping at the ends; a radio answer is chosen as it is reached.",
        zh: "移到当前问题的下一个或上一个答案，到达一端后从另一端继续；单选答案在到达时即被选中。",
      },
      {
        keys: ["Enter"],
        en: "On a chosen answer or a filled field, goes on to the next question, or submits on the last.",
        zh: "在已选的答案或已填写的输入框上，进入下一题；最后一题时提交。",
      },
      {
        keys: ["Control+Enter", "Meta+Enter"],
        en: "Goes on to the next question, or submits on the last, once the answer passes its check.",
        zh: "答案通过校验后进入下一题，最后一题时提交。",
      },
      {
        keys: ["ArrowLeft", "ArrowRight"],
        en: "Outside a text field and a radio answer, goes back a question, or on once this one is answered or skipped.",
        zh: "焦点不在文本框和单选答案上时，返回上一题；当前题已作答或已跳过时，进入下一题。",
      },
      {
        keys: ["A–Z", "1–9"],
        en: "With shortcuts, picks the answer marked with that key, while not typing in a field.",
        zh: "设置 shortcuts 后，不在文本框中输入时，选中标有该键的答案。",
      },
    ],
    notes: [
      {
        en: "Each question is a fieldset named by its legend (QuestionnaireTitle); only the current one is shown, the others are hidden and inert.",
        zh: "每个问题都是以 legend（QuestionnaireTitle）命名的 fieldset；只显示当前问题，其余问题被隐藏并设为 inert。",
      },
      {
        en: "Moving to another question moves focus to it, and the progress (role progressbar, Question 2 of 5) is read politely.",
        zh: "切换问题时焦点随之移动，进度（role 为 progressbar，例如「Question 2 of 5」）以礼貌模式读出。",
      },
      {
        en: "A required question left empty shows its error as an alert, which is read at once; its default wording is English.",
        zh: "必答题留空时，错误信息以 alert 显示并立即读出；默认文字为英文。",
      },
      {
        en: "The keys that apply are listed in aria-keyshortcuts on each question and on the Next and Submit buttons.",
        zh: "可用的按键写在每个问题以及「Next」「Submit」按钮的 aria-keyshortcuts 中。",
      },
    ],
  },
  "radial-menu": {
    keys: [
      {
        keys: ["ArrowRight", "ArrowDown"],
        en: "Picks the next item clockwise, wrapping round.",
        zh: "顺时针选中下一项，转完一圈后继续。",
      },
      {
        keys: ["ArrowLeft", "ArrowUp"],
        en: "Picks the next item anticlockwise, wrapping round.",
        zh: "逆时针选中下一项，转完一圈后继续。",
      },
      {
        keys: ["Enter", "Space"],
        en: "Chooses the picked item.",
        zh: "确认当前选中的项。",
      },
    ],
    notes: [
      {
        en: "The wheel is a single focus stop with role menu; the picked item is its aria-activedescendant, a menuitem named by label.",
        zh: "轮盘只占一个焦点位置，角色为 menu；当前选中的项通过 aria-activedescendant 关联，它是以 label 命名的 menuitem。",
      },
      {
        en: "A disabled item can be picked but not chosen; it is marked aria-disabled.",
        zh: "禁用的项可以被选中，但无法确认；它带有 aria-disabled。",
      },
      {
        en: "Give the wheel an aria-label; showing it, hiding it and closing it on Escape are yours to wire.",
        zh: "请为轮盘设置 aria-label；显示、隐藏以及按 Esc 关闭都需要自行实现。",
      },
      {
        en: "The name in the centre is for sight only and is hidden from screen readers.",
        zh: "中央显示的名称仅作视觉提示，对读屏软件隐藏。",
      },
    ],
  },
  "radio-group": {
    keys: [
      {
        keys: ["ArrowDown", "ArrowRight"],
        en: "Moves to the next radio and chooses it, wrapping at the end.",
        zh: "移到下一个单选项并选中，到末尾后回到第一个。",
      },
      {
        keys: ["ArrowUp", "ArrowLeft"],
        en: "Moves to the previous radio and chooses it, wrapping at the start.",
        zh: "移到上一个单选项并选中，到开头后回到最后一个。",
      },
      {
        keys: ["Space"],
        en: "Chooses the focused radio.",
        zh: "选中当前聚焦的单选项。",
      },
    ],
    notes: [
      {
        en: "The group is one stop on Tab, landing on the chosen radio (or the first, when none is chosen).",
        zh: "整组在 Tab 顺序中只占一个位置，焦点落在已选的单选项上（尚未选择时落在第一个）。",
      },
      {
        en: "It has role radiogroup and each radio role radio with aria-checked; Enter does not choose, and Home and End are not used.",
        zh: "整组的角色是 radiogroup，每个单选项的角色是 radio，带有 aria-checked；Enter 不会选中，Home 与 End 也不起作用。",
      },
      {
        en: "Wrap each radio in a label with its text, and give the group a name with aria-label.",
        zh: "将每个单选项与文字一起放入 label，并用 aria-label 为整组命名。",
      },
      {
        en: "Keyboard focus draws the focus frame on the radio.",
        zh: "键盘聚焦的单选项显示焦点框。",
      },
    ],
  },
  resizable: {
    keys: [
      {
        keys: ["ArrowLeft", "ArrowRight"],
        en: "In a horizontal group, moves the focused edge by 5% of the group.",
        zh: "在水平排列的组中，将聚焦的分隔线移动组宽的 5%。",
      },
      {
        keys: ["ArrowUp", "ArrowDown"],
        en: "In a vertical group, moves the focused edge by 5% of the group.",
        zh: "在垂直排列的组中，将聚焦的分隔线移动组高的 5%。",
      },
      {
        keys: ["Home", "End"],
        en: "Moves the edge as far as it goes, shrinking or growing the panel before it to its limit.",
        zh: "将分隔线移到尽头，使它前面的面板缩到最小或扩到最大。",
      },
      {
        keys: ["Enter"],
        en: "Collapses or restores the panel before the edge, when that panel is collapsible.",
        zh: "分隔线前面的面板可折叠时，将其折叠或恢复。",
      },
      {
        keys: ["F6", "Shift+F6"],
        en: "Moves focus to the next or previous edge in the group.",
        zh: "将焦点移到组内的下一条或上一条分隔线。",
      },
    ],
    notes: [
      {
        en: "Each edge is a focusable separator with aria-valuenow, aria-valuemin and aria-valuemax.",
        zh: "每条分隔线都是可获得焦点的 separator，带有 aria-valuenow、aria-valuemin 与 aria-valuemax。",
      },
      {
        en: "Give each ResizableHandle an aria-label saying what it resizes; the slanted grip is decoration, hidden from screen readers.",
        zh: "请为每个 ResizableHandle 设置 aria-label，说明它调整的是什么；斜切握把只是装饰，对读屏软件隐藏。",
      },
      {
        en: "The edge lights to the accent while pointed at or dragged, and takes the focus colour from the keyboard.",
        zh: "指向或拖动时分隔线以强调色高亮，键盘聚焦时显示焦点色。",
      },
    ],
  },
  "reward-track": {
    keys: [
      {
        keys: ["Tab"],
        en: "Reaches each ready tier's Claim button, and any reward slot that is a button.",
        zh: "依次聚焦各个可领取等级的「Claim」按钮，以及作为按钮的奖励格子。",
      },
      {
        keys: ["Enter", "Space"],
        en: "Claims the focused tier.",
        zh: "领取当前聚焦等级的奖励。",
      },
    ],
    notes: [
      {
        en: "It is an ordered list, one item per tier; give it an aria-label.",
        zh: "它是一个有序列表，每个等级占一项；请为它设置 aria-label。",
      },
      {
        en: "Each row begins with its level and state in words, such as Level 5, ready to claim, your level, hidden from sight; labels says it in another language.",
        zh: "每一行开头都有一段只给读屏软件的文字，说明等级与状态，例如「Level 5, ready to claim, your level」；可通过 labels 换成其他语言。",
      },
      {
        en: "Only a ready tier has a button; a claimed or locked tier says so in text.",
        zh: "只有可领取的等级带按钮；已领取或未解锁的等级以文字说明。",
      },
      {
        en: "Name each reward slot with an aria-label saying what it holds.",
        zh: "请为每个奖励格子设置 aria-label，说明其中的物品。",
      },
    ],
  },
  "scroll-area": {
    keys: [
      {
        keys: ["Tab"],
        en: "Focuses the viewport, when its content overflows.",
        zh: "内容超出时，聚焦可滚动区域。",
      },
      {
        keys: ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"],
        en: "Scroll the focused viewport a little.",
        zh: "小幅滚动当前聚焦的区域。",
      },
      {
        keys: ["PageUp", "PageDown", "Space", "Home", "End"],
        en: "Scroll it by a page, or to either end.",
        zh: "按页滚动，或滚动到两端。",
      },
    ],
    notes: [
      {
        en: "The viewport takes focus only while its content overflows; focus draws the focus outline inside it.",
        zh: "只有内容超出时，可滚动区域才能获得焦点；聚焦时其内侧显示焦点描边。",
      },
      {
        en: "The bars are hidden from screen readers; the wheel, touch and the keyboard scroll as in any box.",
        zh: "滚动条对读屏软件隐藏；滚轮、触摸与键盘的滚动方式与普通容器相同。",
      },
      {
        en: "Controls inside it stay in the Tab order, and the box scrolls to show the one focused.",
        zh: "其中的控件仍在 Tab 顺序中，聚焦时区域会滚动到该控件。",
      },
    ],
  },
  select: {
    keys: [
      {
        keys: ["Enter", "Space", "ArrowDown", "ArrowUp"],
        en: "Opens the list from the focused trigger, with the chosen row highlighted.",
        zh: "在聚焦的触发器上打开列表，并高亮已选的行。",
      },
      {
        keys: ["A–Z"],
        en: "Typing on the closed trigger chooses the first row whose label starts with it; in the open list, it moves the highlight there.",
        zh: "在收起的触发器上输入字符，会直接选中以其开头的第一行；列表打开时则把高亮移到该行。",
      },
      {
        keys: ["ArrowDown", "ArrowUp"],
        en: "Moves the highlight to the next or previous row, stopping at the ends.",
        zh: "将高亮移到下一行或上一行，到达两端时停止。",
      },
      {
        keys: ["Home", "End"],
        en: "Moves the highlight to the first or last row.",
        zh: "将高亮移到第一行或最后一行。",
      },
      {
        keys: ["Enter", "Space"],
        en: "Chooses the highlighted row and closes the list.",
        zh: "选中高亮的行并收起列表。",
      },
      {
        keys: ["Escape"],
        en: "Closes the list without changing the choice.",
        zh: "收起列表，已选项不变。",
      },
    ],
    notes: [
      {
        en: "The trigger has role combobox with aria-haspopup=listbox; the list is a listbox of options.",
        zh: "触发器的角色是 combobox，带有 aria-haspopup=listbox；列表是由 option 组成的 listbox。",
      },
      {
        en: "Inside a Field, the FieldLabel names the trigger; outside one, give it an aria-label.",
        zh: "在 Field 中由 FieldLabel 为触发器命名；不在 Field 中时，请设置 aria-label。",
      },
      {
        en: "While open it is modal: the page does not scroll and a click outside only closes the list; focus then returns to the trigger.",
        zh: "打开期间为模态：页面不能滚动，点击外部只会收起列表；收起后焦点回到触发器。",
      },
      {
        en: "Under reduced motion the list only fades.",
        zh: "开启「减少动态效果」时，列表仅保留淡入淡出。",
      },
    ],
  },
  sheet: {
    keys: [
      {
        keys: ["Tab", "Shift+Tab"],
        en: "Moves through the sheet's controls; focus stays inside while it is open.",
        zh: "在侧边面板内的控件之间移动；打开期间焦点不会离开面板。",
      },
      {
        keys: ["Escape"],
        en: "Closes the sheet.",
        zh: "关闭侧边面板。",
      },
    ],
    notes: [
      {
        en: "A Sheet is a Dialog: role dialog, named by SheetTitle and described by SheetDescription.",
        zh: "Sheet 就是 Dialog：角色为 dialog，由 SheetTitle 提供名称、SheetDescription 提供说明。",
      },
      {
        en: "On open, focus moves to the first control inside; on close it returns to the trigger.",
        zh: "打开时焦点移到其中第一个控件；关闭后回到触发器。",
      },
      {
        en: "The corner close button is named Close; closeLabel renames it, showClose false removes it.",
        zh: "角落的关闭按钮名为「Close」；closeLabel 可为它改名，showClose 设为 false 则将其移除。",
      },
      {
        en: "Under reduced motion it fades instead of sliding in.",
        zh: "开启「减少动态效果」时以淡入淡出代替滑入。",
      },
    ],
  },
  sidebar: {
    keys: [
      {
        keys: ["Meta+B", "Control+B"],
        en: "Opens or closes the sidebar from anywhere on the page.",
        zh: "在页面任意位置打开或收起侧边栏。",
      },
      {
        keys: ["Enter", "Space"],
        en: "On SidebarTrigger, opens or closes it.",
        zh: "在 SidebarTrigger 上打开或收起侧边栏。",
      },
      {
        keys: ["Escape"],
        en: "On a phone, closes the sidebar's sheet.",
        zh: "在手机上关闭侧边栏的面板。",
      },
    ],
    notes: [
      {
        en: "The shortcut is caught everywhere, text fields included, so it takes ⌘B / Ctrl+B from the browser and from text editors on the page.",
        zh: "这个快捷键在任何位置都会被拦截，文本框内也不例外，因此会占用浏览器以及页面中编辑器的 ⌘B / Ctrl+B。",
      },
      {
        en: "SidebarTrigger is named Toggle sidebar; on a phone the sidebar is a modal Sheet named by label (Sidebar), with focus kept inside until it closes.",
        zh: "SidebarTrigger 名为「Toggle sidebar」；在手机上，侧边栏是以 label（默认「Sidebar」）命名的模态 Sheet，关闭前焦点不会离开。",
      },
      {
        en: "isActive fills the row with the accent and marks it aria-current=page.",
        zh: "isActive 以强调色填充该行，并标记为 aria-current=page。",
      },
      {
        en: "Folded away (collapsible offcanvas), the sidebar is inert: its links leave the Tab order until it opens again.",
        zh: "收起后（collapsible 为 offcanvas），侧边栏处于 inert 状态：其中的链接退出 Tab 顺序，直到再次展开。",
      },
      {
        en: "On the icon rail the row's text is clipped, not removed, so it still names the row; the tooltip shows the name on hover and focus.",
        zh: "图标栏模式下，行内文字只是被裁切而非移除，仍作为该行的名称；悬停或聚焦时由提示显示名称。",
      },
      {
        en: "Keyboard focus outlines a row in the focus colour.",
        zh: "键盘聚焦的行以焦点色描边。",
      },
    ],
  },
  slider: {
    keys: [
      {
        keys: ["ArrowRight", "ArrowUp"],
        en: "Raises the focused thumb by one step.",
        zh: "将聚焦的滑块增加一个步长。",
      },
      {
        keys: ["ArrowLeft", "ArrowDown"],
        en: "Lowers the focused thumb by one step.",
        zh: "将聚焦的滑块减少一个步长。",
      },
      {
        keys: ["PageUp", "PageDown"],
        en: "Raises or lowers it by largeStep, 10 by default.",
        zh: "按 largeStep（默认 10）增加或减少。",
      },
      {
        keys: ["Shift+ArrowRight", "Shift+ArrowLeft"],
        en: "Moves it by largeStep as well.",
        zh: "同样按 largeStep 调整。",
      },
      {
        keys: ["Home", "End"],
        en: "Moves it to the minimum or maximum; with two thumbs, only as far as the other thumb.",
        zh: "移到最小值或最大值；有两个滑块时，最多移到另一个滑块处。",
      },
    ],
    notes: [
      {
        en: "Each thumb holds a range input, so the thumb is what takes focus and what screen readers announce, with its value.",
        zh: "每个滑块内都有一个 range 类型的 input，因此获得焦点、被读屏软件读出数值的都是滑块本身。",
      },
      {
        en: "Give the Slider an aria-label: it names the thumb; with two thumbs they are named with , from and , to after it, which labels.thumb says in another language.",
        zh: "请为 Slider 设置 aria-label：它会成为滑块的名称；有两个滑块时，名称后分别加上「, from」与「, to」，可通过 labels.thumb 改用其他语言。",
      },
      {
        en: "Keyboard focus draws the focus frame on the thumb.",
        zh: "键盘聚焦的滑块显示焦点框。",
      },
    ],
  },
  switch: {
    keys: [
      {
        keys: ["Space", "Enter"],
        en: "Turns the focused switch on or off.",
        zh: "打开或关闭当前聚焦的开关。",
      },
    ],
    notes: [
      {
        en: "It has role switch with aria-checked; a hidden input carries its value for forms.",
        zh: "它的角色是 switch，带有 aria-checked；表单的值由一个隐藏的 input 提交。",
      },
      {
        en: "Name it with a label around it and its text, a FieldLabel, or aria-label.",
        zh: "将它与文字一起放入 label、使用 FieldLabel，或设置 aria-label，为它提供名称。",
      },
      {
        en: "Keyboard focus outlines the track in the focus colour.",
        zh: "键盘聚焦时，轨道以焦点色描边。",
      },
    ],
  },
  tabs: {
    keys: [
      {
        keys: ["ArrowLeft", "ArrowRight"],
        en: "Moves focus to the previous or next tab, wrapping at the ends.",
        zh: "将焦点移到上一个或下一个标签页，到达一端后从另一端继续。",
      },
      {
        keys: ["Home", "End"],
        en: "Moves focus to the first or last tab.",
        zh: "将焦点移到第一个或最后一个标签页。",
      },
      {
        keys: ["Enter", "Space"],
        en: "Activates the focused tab and shows its panel.",
        zh: "激活当前聚焦的标签页并显示其面板。",
      },
      {
        keys: ["Tab"],
        en: "Moves focus from the tabs to the panel shown.",
        zh: "焦点从标签页移到当前显示的面板。",
      },
    ],
    notes: [
      {
        en: "Base UI gives the parts the tablist, tab and tabpanel roles and ties each tab to its panel.",
        zh: "Base UI 为各部分提供 tablist、tab 与 tabpanel 角色，并把每个标签页与其面板关联起来。",
      },
      {
        en: "Moving focus does not switch tabs (activateOnFocus is false by default); set activateOnFocus on TabsList to switch as focus moves.",
        zh: "仅移动焦点不会切换标签页（activateOnFocus 默认为 false）；希望焦点移到哪里就切换到哪里时，请为 TabsList 设置 activateOnFocus。",
      },
      {
        en: "With hotkeys, the two keys step to the previous and next tab from anywhere, skipping disabled tabs, except while typing in a field or with a modifier held; they are listed in aria-keyshortcuts, and the key hints are hidden from screen readers.",
        zh: "设置 hotkeys 后，在页面任意位置按这两个键即可前后切换，并跳过禁用的标签页；在文本框中输入或按住修饰键时不生效。这两个键写在 aria-keyshortcuts 中，按键提示对读屏软件隐藏。",
      },
      {
        en: "Keyboard focus draws the focus frame on the tab; under reduced motion the accent slab jumps to the new tab instead of sliding.",
        zh: "键盘聚焦的标签页显示焦点框；开启「减少动态效果」时，强调色斜切块直接跳到新的标签页，不再滑动。",
      },
    ],
  },
  textarea: {
    keys: [],
    notes: [
      {
        en: "Inside a Field it is the Field's control: the FieldLabel names it, and FieldDescription and FieldError describe it.",
        zh: "在 Field 中它就是 Field 的控件：由 FieldLabel 命名，由 FieldDescription 与 FieldError 提供说明。",
      },
      {
        en: "Outside a Field, give it a label or aria-label.",
        zh: "不在 Field 中时，请用 label 或 aria-label 命名。",
      },
      {
        en: "Keyboard focus turns its outline yellow; aria-invalid turns it red.",
        zh: "键盘聚焦时描边变为黄色；设置 aria-invalid 时变为红色。",
      },
    ],
  },
  toast: {
    keys: [
      {
        keys: ["F6"],
        en: "Moves focus to the notifications and pauses their timers.",
        zh: "将焦点移到通知区域，并暂停计时。",
      },
      {
        keys: ["Tab", "Shift+Tab"],
        en: "Moves between the toasts and their buttons.",
        zh: "在各条通知及其按钮之间移动。",
      },
      {
        keys: ["Escape"],
        en: "Closes the focused toast.",
        zh: "关闭当前聚焦的通知。",
      },
    ],
    notes: [
      {
        en: "The corner is a region named Notifications with aria-live polite, so each toast is read as it arrives; priority high is announced at once, as an alert.",
        zh: "通知所在的角落是名为「Notifications」的 region，带有 aria-live=polite，每条通知出现时都会被读出；priority 为 high 的通知以 alert 方式立即读出。",
      },
      {
        en: "Each toast is a dialog named by its title, and leaves after 5 s, held while pointed at or while focus is among the toasts.",
        zh: "每条通知都是以标题命名的 dialog，5 秒后消失；指针悬停或焦点位于通知之间时暂停计时。",
      },
      {
        en: "Each close button is named Close; closeLabel on ToastProvider renames it.",
        zh: "每个关闭按钮名为「Close」；可通过 ToastProvider 的 closeLabel 改名。",
      },
    ],
  },
  toggle: {
    keys: [
      {
        keys: ["Enter", "Space"],
        en: "Presses or releases the focused toggle.",
        zh: "按下或松开当前聚焦的切换按钮。",
      },
    ],
    notes: [
      {
        en: "It is a button that reports its state as aria-pressed.",
        zh: "它是一个以 aria-pressed 表示状态的按钮。",
      },
      {
        en: "A toggle that shows only an icon needs an aria-label.",
        zh: "只显示图标的切换按钮需要设置 aria-label。",
      },
      {
        en: "Its focus frame and press are Button's; under reduced motion the press does not shrink it.",
        zh: "焦点框和按下效果都与 Button 相同；开启「减少动态效果」时按下不会缩小。",
      },
    ],
  },
  "toggle-group": {
    keys: [
      {
        keys: ["ArrowLeft", "ArrowRight"],
        en: "Moves focus to the previous or next item, wrapping at the ends.",
        zh: "将焦点移到上一项或下一项，到达一端后从另一端继续。",
      },
      {
        keys: ["Home", "End"],
        en: "Moves focus to the first or last item.",
        zh: "将焦点移到第一项或最后一项。",
      },
      {
        keys: ["Enter", "Space"],
        en: "Presses or releases the focused item.",
        zh: "按下或松开当前聚焦的项。",
      },
    ],
    notes: [
      {
        en: "The group is one stop on Tab, returning to the item last focused.",
        zh: "整组在 Tab 顺序中只占一个位置，焦点回到上次聚焦的项。",
      },
      {
        en: "It has role group and each item reports aria-pressed; name the group with aria-label, and give icon-only items their own.",
        zh: "整组的角色是 group，每一项以 aria-pressed 表示状态；请用 aria-label 为整组命名，只显示图标的项也需要各自的 aria-label。",
      },
      {
        en: "With orientation vertical, ArrowUp and ArrowDown move instead.",
        zh: "orientation 为 vertical 时，改用上下方向键移动。",
      },
      {
        en: "Without multiple, pressing one item releases the others.",
        zh: "未设置 multiple 时，按下一项会松开其他项。",
      },
    ],
  },
  tooltip: {
    keys: [
      {
        keys: ["Tab"],
        en: "Focusing the trigger from the keyboard shows the tooltip at once; moving focus away hides it.",
        zh: "通过键盘聚焦触发器时立即显示提示，焦点离开后隐藏。",
      },
      {
        keys: ["Escape"],
        en: "Hides the tooltip.",
        zh: "隐藏提示。",
      },
    ],
    notes: [
      {
        en: "On hover it waits before showing: 400 ms inside a TooltipProvider, 600 ms without one; a click on the trigger hides it.",
        zh: "指针悬停时会延迟显示：在 TooltipProvider 内为 400 ms，没有时为 600 ms；点击触发器会隐藏提示。",
      },
      {
        en: "Base UI does not tie the tooltip to its trigger with ARIA, so screen readers may never read it: the trigger needs its own name, its text or an aria-label.",
        zh: "Base UI 没有用 ARIA 把提示与触发器关联，读屏软件可能不会读出提示：触发器必须有自己的名称，即其中的文字或 aria-label。",
      },
      {
        en: "Keep it to a few words; anything to read twice or act in belongs in a Popover.",
        zh: "提示控制在几个字以内；需要反复阅读或在其中操作的内容请用 Popover。",
      },
      {
        en: "Under reduced motion it only fades.",
        zh: "开启「减少动态效果」时仅保留淡入淡出。",
      },
    ],
  },
};
