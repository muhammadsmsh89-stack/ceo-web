import { trustStrip } from "@/data/content";

export function TrustStrip() {
  return (
    <section className="border-y border-line">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-center gap-x-10 gap-y-3 px-5 py-6 md:justify-between md:px-8 md:py-7">
        {trustStrip.map((item) => (
          <span key={item} className="font-mono-tag text-[11px] text-ink-faint md:text-[12px]">
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
