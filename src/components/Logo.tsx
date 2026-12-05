type MarkProps = { className?: string; tone?: "color" | "light" };

/** House outline + pulse line, with a crescent above the roof for "day and night" care. */
export function LogoMark({ className, tone = "color" }: MarkProps) {
  const body = tone === "light" ? "#fffdf9" : "#0e5a4e";
  const accent = tone === "light" ? "#f2b796" : "#c4532b";
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none">
      <path
        d="M7.5 22.5 24 9l16.5 13.5V37a4 4 0 0 1-4 4h-25a4 4 0 0 1-4-4V22.5Z"
        stroke={body}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 29h5.8l2.6-5.6 4.4 10.8 3-6.7h7.2"
        stroke={accent}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M37.6 4.2a5.4 5.4 0 1 0 4.8 7.9 4.3 4.3 0 0 1-4.8-7.9Z"
        fill={accent}
      />
    </svg>
  );
}

export function Logo({
  tone = "color",
  className = "",
  compact = false,
}: MarkProps & { compact?: boolean }) {
  const light = tone === "light";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark
        tone={tone}
        className={`shrink-0 transition-all duration-500 ${compact ? "h-9 w-9" : "h-10 w-10"}`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold transition-all duration-500 ${compact ? "text-[1.4rem]" : "text-[1.6rem]"} ${
            light ? "text-paper" : "text-ink"
          }`}
        >
          Sebaghar
        </span>
        <span
          className={`overflow-hidden text-[0.62rem] font-semibold uppercase tracking-[0.22em] transition-all duration-500 ${
            compact ? "mt-0 max-h-0 opacity-0" : "mt-1 max-h-4 opacity-100"
          } ${light ? "text-mint" : "text-pine"}`}
        >
          24×7 Health Care Services
        </span>
      </span>
    </span>
  );
}
