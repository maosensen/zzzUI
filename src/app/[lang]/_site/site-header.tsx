import Link from "next/link";
import type { ReactNode } from "react";
import { link, pick } from "@/lib/i18n/server";
import { REPO_URL } from "@/lib/site";
import { version } from "../../../../package.json";
import { DocsSearch } from "./docs-search";
import { LangSwitch } from "./lang-switch";
import { Mark } from "./mark";
import { searchGroups } from "./search-index";
import { SiteAccentPicker } from "./site-accent-picker";

const navLink =
  "whitespace-nowrap font-bold font-zero text-zero-sm text-zero-text-2 italic sm:text-zero-md outline-none hover:text-zero-text focus-visible:text-zero-focus";

/** The black bar across the top of every public page. `end` holds what sits at its right. */
export function SiteHeader({ end }: { end?: ReactNode }) {
  return (
    <header className="sticky top-0 z-zero-sticky flex h-16 items-center gap-4 bg-zero-void px-4 sm:gap-8 sm:px-8">
      <Link
        href={link("/")}
        className="flex rotate-(--zero-tilt) items-center gap-2 font-black font-zero text-zero-xl italic outline-none focus-visible:text-zero-focus"
      >
        {/* the bar has no room for it on the narrowest phones */}
        <Mark className="size-7 shrink-0 [--mark-dot:var(--color-zero-accent)] max-[390px]:hidden" />
        <span>
          zzz<span className="text-zero-accent">UI</span>
        </span>
      </Link>
      <Link
        href={link("/docs/changelog")}
        aria-label={pick({
          en: `v${version} changelog`,
          zh: `v${version} 更新日志`,
        })}
        className="slab slab-cut-both inline-flex items-center font-bold font-zero-text text-zero-text-2 text-zero-xs outline-none [--slab-h:1.5rem] [--slab-o:var(--zero-stroke-thin)] [--slab-px:0.5rem] hover:[--slab-ink:var(--color-zero-text)] focus-visible:[--slab-line:var(--color-zero-focus)] max-lg:hidden"
      >
        v{version}
      </Link>
      <nav
        aria-label={pick({ en: "Site", zh: "站点" })}
        className="flex gap-4 sm:gap-6"
      >
        <Link href={link("/docs")} className={navLink}>
          {pick({ en: "Docs", zh: "文档" })}
        </Link>
        {/* on a phone the search takes its place */}
        <Link
          href={link("/docs/button")}
          className={`${navLink} max-sm:hidden`}
        >
          {pick({ en: "Components", zh: "组件" })}
        </Link>
        <Link
          href={link("/docs/blocks")}
          className={`${navLink} max-sm:hidden`}
        >
          {pick({ en: "Blocks", zh: "代码块" })}
        </Link>
        <Link
          href={link("/docs/charts")}
          className={`${navLink} max-sm:hidden`}
        >
          {pick({ en: "Charts", zh: "图表" })}
        </Link>
        <Link href={link("/examples")} className={`${navLink} max-sm:hidden`}>
          {pick({ en: "Examples", zh: "示例" })}
        </Link>
        <Link href={link("/docs/icons")} className={`${navLink} max-sm:hidden`}>
          {pick({ en: "Icons", zh: "图标" })}
        </Link>
      </nav>
      <div className="ms-auto flex items-center gap-3 sm:gap-6">
        <DocsSearch groups={searchGroups()} />
        <LangSwitch className={navLink} />
        <a
          href={REPO_URL}
          aria-label={pick({
            en: "zzzUI on GitHub",
            zh: "zzzUI 的 GitHub 仓库",
          })}
          className="-m-1 p-1 text-zero-text-2 outline-none hover:text-zero-text focus-visible:text-zero-focus"
        >
          {/* GitHub's own mark, for the link to GitHub: the site's alone, not one of zzzUI's icons */}
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="size-5"
          >
            <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
          </svg>
        </a>
        {/* on a phone the swatch alone is the button: the chevron would push the bar off the screen */}
        <SiteAccentPicker className="max-sm:[&>svg]:hidden" />
        {end ? <div className="max-sm:hidden">{end}</div> : null}
      </div>
    </header>
  );
}
