import { services } from "@/data/content";
import { company } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";

export function Services() {
  return (
    <section id="services" className="border-t border-line px-5 py-20 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <span className="font-mono-tag text-[11px] text-accent-soft">Услуги</span>
          <h2 className="mt-4 max-w-[16ch] text-[34px] font-bold leading-[1.05] tracking-[-0.02em] text-ink sm:text-[44px] md:text-[52px]">
            Три формата работы.
          </h2>
        </Reveal>

        <div className="mt-14 flex flex-col md:mt-20">
          {services.map((service, i) => (
            <Reveal key={service.index} delay={i * 0.05}>
              <div className="grid grid-cols-1 gap-4 border-t border-line py-8 last:border-b md:grid-cols-[100px_1fr_1.2fr] md:items-center md:gap-8 md:py-10">
                <span className="font-mono-tag text-[13px] text-ink-faint">{service.index}</span>
                <h3 className="text-[26px] font-bold tracking-[-0.01em] text-ink md:text-[30px]">
                  {service.title}
                </h3>
                <p className="max-w-[52ch] text-[15px] leading-relaxed text-ink-muted">
                  {service.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-col items-start gap-5 rounded-2xl border border-line bg-bg-2 p-7 md:mt-20 md:flex-row md:items-center md:justify-between md:p-9">
            <p className="text-[15px] text-ink-muted md:max-w-[36ch]">
              Стоимость рассчитывается после понимания задачи.
            </p>
            <a
              href={company.telegram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full items-center justify-center rounded-full bg-ink px-7 text-[15px] font-medium text-bg transition-transform hover:scale-[1.02] active:scale-[0.98] md:w-auto"
            >
              Получить предложение
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
