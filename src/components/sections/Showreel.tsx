import Image from "next/image";
import { featuredProjects, minorProjects } from "@/data/projects";
import { withBasePath } from "@/lib/basePath";
import { Reveal } from "@/components/ui/Reveal";

const tiles = [
  ...featuredProjects.map((p) => ({ name: p.name, image: p.image })),
  ...minorProjects.filter((p) => p.image).map((p) => ({ name: p.name, image: p.image! })),
];

export function Showreel() {
  return (
    <section className="overflow-hidden border-t border-line py-20 md:py-32">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <Reveal>
          <h2 className="max-w-[20ch] text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[44px] md:text-[56px]">
            Дёшево выглядит —
            <br />
            <span className="text-accent-soft">дёшево продаёт.</span>
          </h2>
        </Reveal>
      </div>

      <div className="relative mt-14 md:mt-20">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent md:w-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent md:w-40" />
        <div className="flex w-max marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex gap-4 pr-4 md:gap-5 md:pr-5">
              {tiles.map((tile, i) => (
                <div
                  key={`${dup}-${tile.name}-${i}`}
                  className="relative h-[220px] w-[300px] shrink-0 overflow-hidden rounded-xl border border-line bg-bg-2 md:h-[280px] md:w-[380px]"
                >
                  <Image
                    src={withBasePath(tile.image)}
                    alt={tile.name}
                    fill
                    sizes="380px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
                  <span className="absolute bottom-3.5 left-4 font-mono-tag text-[10.5px] text-white/85">
                    {tile.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
