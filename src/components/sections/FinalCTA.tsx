import { company } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-t border-line px-5 py-24 md:px-8 md:py-40">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[420px] bg-[radial-gradient(55%_60%_at_50%_100%,rgba(61,91,255,0.14),transparent_70%)]" />

      <div className="mx-auto max-w-[900px] text-center">
        <Reveal>
          <span className="font-mono-tag text-[11px] text-accent-soft">Есть проект?</span>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mx-auto mt-6 max-w-[16ch] text-[36px] font-bold leading-[1.06] tracking-[-0.02em] text-ink sm:text-[52px] md:text-[68px]">
            Давайте сделаем сильный сайт для вашего бизнеса.
          </h2>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={company.telegram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 w-full items-center justify-center rounded-full bg-accent px-8 text-[16px] font-medium text-white transition-transform hover:scale-[1.02] active:scale-[0.98] sm:h-14 sm:w-auto"
            >
              Написать в Telegram →
            </a>
            <a
              href={company.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 w-full items-center justify-center rounded-full border border-line-strong px-8 text-[16px] font-medium text-ink transition-colors hover:border-ink/40 sm:h-14 sm:w-auto"
            >
              WhatsApp →
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <a
            href={company.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-block text-[14px] text-ink-muted transition-colors hover:text-ink"
          >
            Instagram · {company.instagram.handle}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
