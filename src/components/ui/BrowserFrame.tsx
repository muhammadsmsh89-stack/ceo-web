import clsx from "clsx";
import type { ReactNode } from "react";

export function BrowserFrame({
  url,
  children,
  className,
  chromeClassName,
}: {
  url: string;
  children: ReactNode;
  className?: string;
  chromeClassName?: string;
}) {
  return (
    <div
      className={clsx(
        "overflow-hidden rounded-xl border border-line-strong bg-bg-2 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.7)]",
        className,
      )}
    >
      <div
        className={clsx(
          "flex h-9 items-center gap-3 border-b border-line bg-bg-3 px-3.5",
          chromeClassName,
        )}
      >
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <div className="flex h-5 flex-1 items-center truncate rounded-md bg-white/[0.06] px-3 font-mono-tag text-[9.5px] tracking-wide text-ink-faint">
          {url}
        </div>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
