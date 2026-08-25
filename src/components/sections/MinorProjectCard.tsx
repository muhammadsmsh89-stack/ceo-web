"use client";

import Image from "next/image";
import clsx from "clsx";
import { motion } from "framer-motion";
import type { MinorProject } from "@/data/projects";
import { withBasePath } from "@/lib/basePath";

export function MinorProjectCard({ project }: { project: MinorProject }) {
  return (
    <motion.a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={clsx(
        "group relative flex aspect-[4/5] w-[220px] shrink-0 flex-col justify-end overflow-hidden rounded-xl border border-line p-5 sm:w-[240px] md:w-auto",
        project.tone === "light" ? "bg-[#efece3]" : "bg-bg-2",
      )}
    >
      {project.image && (
        <>
          <Image
            src={withBasePath(project.image)}
            alt={project.imageAlt ?? project.name}
            fill
            sizes="240px"
            className="object-cover opacity-80 transition-all duration-500 group-hover:scale-[1.05] group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/0" />
        </>
      )}
      <div className="relative">
        <p
          className={clsx(
            "font-display text-[19px] font-bold leading-tight",
            project.image || project.tone === "dark" ? "text-white" : "text-[#141414]",
          )}
        >
          {project.name}
        </p>
        <p
          className={clsx(
            "mt-1.5 text-[11.5px] leading-snug",
            project.image
              ? "text-white/70"
              : project.tone === "dark"
                ? "text-ink-muted"
                : "text-[#141414]/60",
          )}
        >
          {project.niche}
        </p>
      </div>
    </motion.a>
  );
}
