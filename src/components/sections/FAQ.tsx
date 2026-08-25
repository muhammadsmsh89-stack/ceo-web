"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { faq } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-line px-5 py-20 md:px-8 md:py-32">
      <div className="mx-auto max-w-[860px]">
        <Reveal>
          <span className="font-mono-tag text-[11px] text-accent-soft">Вопросы</span>
          <h2 className="mt-4 text-[34px] font-bold leading-[1.05] tracking-[-0.02em] text-ink sm:text-[44px] md:text-[52px]">
            FAQ
          </h2>
        </Reveal>

        <div className="mt-12 flex flex-col border-t border-line md:mt-16">
          {faq.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={item.question} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-[16px] font-medium text-ink md:text-[18px]">
                    {item.question}
                  </span>
                  <span
                    className={clsx(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink-muted transition-transform duration-300",
                      open && "rotate-45",
                    )}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[60ch] pb-6 text-[14.5px] leading-relaxed text-ink-muted">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
