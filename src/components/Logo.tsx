import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";
import { withBasePath } from "@/lib/basePath";

export function Logo({ className, mark = false }: { className?: string; mark?: boolean }) {
  return (
    <Link
      href="/"
      className={clsx(
        "group inline-flex items-center gap-2.5 select-none",
        className,
      )}
      aria-label="CEO WEB — на главную"
    >
      <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-[7px]">
        <Image
          src={withBasePath("/brand/logo.png")}
          alt="CEO WEB"
          fill
          sizes="32px"
          className="object-cover"
          priority
        />
      </span>
      {!mark && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[15px] font-bold tracking-[-0.01em] text-ink">
            CEO WEB
          </span>
          <span className="mt-0.5 font-mono-tag text-[9px] text-ink-muted">
            Сайты для бизнеса
          </span>
        </span>
      )}
    </Link>
  );
}
