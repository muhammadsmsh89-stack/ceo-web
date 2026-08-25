import { advantages } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";

export function Advantages() {
  return (
    <section className="px-5 py-20 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <span className="font-mono-tag text-[11px] text-accent-soft">Преимущества</span>
        </Reveal>

        <div className="mt-8 grid gap-8 border-t border-line pt-10 sm:grid-cols-2 sm:gap-x-10 md:gap-x-14 lg:grid-cols-4">
          {advantages.map((item, i) => (
            <Reveal key={item.index} delay={i * 0.06}>
              <div className="flex h-full flex-col">
                <span className="font-mono-tag text-[12px] text-ink-faint">{item.index}</span>
                <h3 className="mt-5 text-[21px] font-bold tracking-[-0.01em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-ink-muted">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
