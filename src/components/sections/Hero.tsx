"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { company } from "@/data/company";
import { withBasePath } from "@/lib/basePath";
import { BrowserFrame } from "@/components/ui/BrowserFrame";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-10 md:px-8 md:pb-28 md:pt-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] bg-[radial-gradient(60%_50%_at_50%_0%,rgba(61,91,255,0.16),transparent_70%)]" />

      <div className="mx-auto max-w-[1240px]">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-line-strong px-3.5 py-1.5 font-mono-tag text-[10px] text-ink-muted md:mb-8"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          CEO WEB — разработка сайтов
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8">
          <div>
            <h1 className="max-w-[13ch] text-[13vw] font-bold leading-[0.98] tracking-[-0.03em] text-ink sm:text-[56px] md:text-[68px] lg:max-w-none lg:text-[64px] xl:text-[76px]">
              {["Сайты, которые", "усиливают бизнес."].map((line, i) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease, delay: 0.1 + i * 0.1 }}
                  className="block overflow-hidden"
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.32 }}
              className="mt-6 max-w-[46ch] text-[16px] leading-relaxed text-ink-muted md:text-[18px]"
            >
              Создаю современные сайты для бизнеса — от концепции и структуры до разработки и
              запуска. Работаете напрямую со мной, без менеджеров и цепочки подрядчиков.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.42 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href="#portfolio"
                className="inline-flex h-13 items-center justify-center rounded-full bg-ink px-7 text-[15px] font-medium text-bg transition-transform hover:scale-[1.02] active:scale-[0.98] sm:h-12"
              >
                Посмотреть работы
              </a>
              <a
                href={company.telegram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-line-strong px-7 text-[15px] font-medium text-ink transition-colors hover:border-ink/40 sm:h-12"
              >
                Обсудить проект
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.28 }}
            className="relative mx-auto w-full max-w-[420px] lg:mx-0 lg:max-w-none"
          >
            <div className="relative aspect-[4/5] w-full lg:aspect-[5/6]">
              <div className="absolute left-0 top-6 w-[78%] -rotate-3">
                <BrowserFrame url="etel-clinic.ru">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={withBasePath("/portfolio/etel-clinic/reception.webp")}
                      alt="Проект: Этель — сеть клиник косметологии"
                      fill
                      sizes="(min-width: 1024px) 320px, 60vw"
                      className="object-cover"
                    />
                  </div>
                </BrowserFrame>
              </div>

              <div className="absolute bottom-8 right-0 w-[70%] rotate-2 lg:bottom-2">
                <BrowserFrame url="hpd-studio.ru">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={withBasePath("/portfolio/hpd-studio/hero.jpg")}
                      alt="Проект: HPD Studio — детейлинг"
                      fill
                      sizes="(min-width: 1024px) 300px, 55vw"
                      className="object-cover"
                    />
                  </div>
                </BrowserFrame>
              </div>

              <div className="absolute left-[10%] top-[46%] w-[52%] -rotate-1 sm:top-[42%]">
                <BrowserFrame url="modnoe-mesto.ru" className="shadow-[0_50px_140px_-30px_rgba(0,0,0,0.85)]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={withBasePath("/portfolio/modnoe-mesto/hero-bmw7.webp")}
                      alt="Проект: MODNOE MESTO — детейлинг-центр"
                      fill
                      sizes="(min-width: 1024px) 260px, 45vw"
                      className="object-cover"
                    />
                  </div>
                </BrowserFrame>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
