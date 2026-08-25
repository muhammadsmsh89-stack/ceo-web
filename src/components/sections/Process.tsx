import { process } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";

export function Process() {
  return (
    <section id="process" className="border-t border-line bg-bg-2 px-5 py-20 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1000px]">
        <Reveal>
          <span className="font-mono-tag text-[11px] text-accent-soft">Процесс</span>
          <h2 className="mt-4 max-w-[16ch] text-[34px] font-bold leading-[1.05] tracking-[-0.02em] text-ink sm:text-[44px] md:text-[52px]">
            Как проходит работа
          </h2>
        </Reveal>

        <div className="relative mt-14 md:mt-20">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-line md:left-[19px]" />
          <div className="flex flex-col">
            {process.map((step, i) => (
              <Reveal key={step.index} delay={i * 0.06}>
                <div className="relative flex gap-6 py-6 md:gap-9 md:py-8">
                  <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong bg-bg-2 font-mono-tag text-[11px] text-ink-muted md:h-10 md:w-10">
                    {step.index}
                  </div>
                  <div className="pt-0.5">
                    <h3 className="text-[19px] font-bold tracking-[-0.01em] text-ink md:text-[22px]">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-[48ch] text-[14.5px] leading-relaxed text-ink-muted">
                      {step.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
