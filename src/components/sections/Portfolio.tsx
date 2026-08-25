import { featuredProjects, minorProjects } from "@/data/projects";
import { company } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "./ProjectCard";
import { MinorProjectCard } from "./MinorProjectCard";

export function Portfolio() {
  return (
    <section id="portfolio" className="px-5 py-20 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <span className="font-mono-tag text-[11px] text-accent-soft">Портфолио</span>
          <h2 className="mt-4 max-w-[16ch] text-[34px] font-bold leading-[1.05] tracking-[-0.02em] text-ink sm:text-[44px] md:text-[52px]">
            Не рассказываю, каким будет сайт.
            <br />
            Показываю.
          </h2>
        </Reveal>

        <div className="mt-14 flex flex-col gap-16 md:mt-20 md:gap-28">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        <div className="mt-20 md:mt-28">
          <Reveal className="mb-6 flex items-center justify-between md:mb-8">
            <span className="font-mono-tag text-[11px] text-ink-faint">Ещё проекты</span>
          </Reveal>
          <div className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {minorProjects.map((project) => (
              <MinorProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>

        <Reveal className="mt-14 flex justify-center md:mt-20">
          <a
            href={company.portfolioChannel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[15px] font-medium text-ink underline decoration-line-strong decoration-1 underline-offset-4 transition-colors hover:text-accent-soft hover:decoration-accent-soft"
          >
            Смотреть всё портфолио →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
