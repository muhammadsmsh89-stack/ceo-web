"use client";

import Image from "next/image";
import clsx from "clsx";
import { motion } from "framer-motion";
import type { FeaturedProject } from "@/data/projects";
import { withBasePath } from "@/lib/basePath";

const ease = [0.22, 1, 0.36, 1] as const;

export function ProjectCard({
  project,
  index,
}: {
  project: FeaturedProject;
  index: number;
}) {
  const num = String(index + 1).padStart(2, "0");
  const reverse = project.layout === "split" && index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease }}
      className={clsx(
        "grid gap-6 md:gap-10",
        project.layout === "split" && "md:grid-cols-2 md:items-center",
      )}
    >
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className={clsx(
          "group relative block overflow-hidden rounded-2xl border border-line bg-bg-2",
          project.layout === "split" && reverse && "md:order-2",
          project.layout === "full" && "aspect-[4/5] w-full sm:aspect-[16/10]",
          project.layout === "split" && "aspect-[4/5] w-full",
          project.layout === "bleed" && "aspect-[3/4] w-full sm:aspect-[16/9]",
        )}
      >
        <Image
          src={withBasePath(project.image)}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 768px) 620px, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0" />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 md:p-6">
          <span className="font-mono-tag text-[10px] text-white/70">
            PROJECT {num}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 font-mono-tag text-[10px] text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
            Открыть проект →
          </span>
        </div>
      </a>

      <div className={clsx(project.layout === "split" && reverse && "md:order-1")}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tag text-[10.5px] text-ink-faint">
          <span>{project.niche}</span>
          {project.city && (
            <>
              <span className="opacity-40">·</span>
              <span>{project.city}</span>
            </>
          )}
        </div>
        <h3 className="mt-3 text-[30px] font-bold leading-[1.05] tracking-[-0.02em] text-ink sm:text-[36px] md:text-[38px]">
          {project.name}
        </h3>
        <p className="mt-3 text-[14px] text-ink-muted">{project.type}</p>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-ink underline decoration-line-strong decoration-1 underline-offset-4 transition-colors hover:text-accent-soft hover:decoration-accent-soft md:hidden"
        >
          Открыть проект →
        </a>
      </div>
    </motion.article>
  );
}
