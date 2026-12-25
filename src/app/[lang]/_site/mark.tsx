// Written by `pnpm matrix:favicons` in yPulse from src/assets/marks/zzzUI.svg. Change it there.

/** The mark of zzzUI in the surrounding text colour. `--mark-dot` recolours its dot. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        opacity=".5"
        d="M15.58 5.39l-7.47 11.91h-3.61a2 2 0 0 0-1.68.91l7.47-11.91h3.61a2 2 0 0 0 1.68-.91Z"
      />
      <path d="M4.1 2.3h9.8a2 2 0 0 1 0 4h-9.8a2 2 0 0 1 0-4ZM4.5 17.3h8a2 2 0 0 1 0 4h-8a2 2 0 0 1 0-4Z" />
      <circle
        fill="var(--mark-dot, oklch(0.7 0.17 65))"
        cx="19.3"
        cy="19.1"
        r="2.6"
      />
    </svg>
  );
}
