import { Reveal } from "@/components/ui/Reveal";

export function Positioning() {
  return (
    <section className="border-y border-line bg-bg-2 px-5 py-20 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1000px] text-center">
        <Reveal>
          <span className="font-mono-tag text-[11px] text-accent-soft">Как это устроено</span>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mx-auto mt-5 max-w-[18ch] text-[32px] font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-[42px] md:text-[52px]">
            Не агентство.
            <br />И в этом преимущество.
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-7 max-w-[52ch] text-[16px] leading-relaxed text-ink-muted md:text-[19px]">
            Вы общаетесь напрямую с человеком, который проектирует и делает ваш сайт — без
            передачи задачи от менеджера дизайнеру и от дизайнера разработчику.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
