import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal, SectionHeading } from "./shared";
import { PROJECTS } from "@/data";

function ProjectCard({ project, index, className, reveal = true }) {
  const card = (
      <article
        data-testid={project.id}
        className="group relative border border-line/80 bg-card2/70 overflow-hidden h-full flex flex-col hover:border-cyanic/40 transition-colors duration-300"
      >
        {project.image ? (
          <div className="relative overflow-hidden aspect-[16/9] border-b border-line">
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="w-full h-full object-cover saturate-[0.85] contrast-105 group-hover:saturate-100 group-hover:scale-[1.04] transition-all duration-700"
            />
            <div className="absolute top-4 left-4 font-mono text-[0.625rem] tracking-[0.25em] text-[#0A0A0A] bg-obsidian/80 border border-cyanic/30 px-3 py-1.5">
              {project.category}
            </div>
            {project.period && (
              <div className="absolute top-4 right-4 font-mono text-[0.625rem] tracking-widest text-[#0A0A0A] bg-obsidian/80 px-2.5 py-1.5">
                {project.period}
              </div>
            )}
          </div>
        ) : (
          <div className="relative aspect-[16/9] blueprint-grid-fine bg-panel/80 flex flex-col items-center justify-center border-b border-line/60">
            <span className="font-mono text-[0.625rem] tracking-[0.25em] text-[#0A0A0A] bg-obsidian/80 border border-cyanic/30 px-3 py-1.5 absolute top-4 left-4">
              {project.category}
            </span>
            {project.period && (
              <span className="font-mono text-[0.625rem] tracking-widest text-[#0A0A0A] bg-obsidian/80 px-2.5 py-1.5 absolute top-4 right-4">
                {project.period}
              </span>
            )}
            <span className="font-syne text-4xl text-[#0A0A0A] font-bold">Ø</span>
            <span className="mt-3 px-6 text-center font-mono text-[0.625rem] tracking-[0.2em] text-[#0A0A0A]">
              {project.schematic}
            </span>
            <span className="mt-2 font-mono text-[0.5625rem] tracking-[0.2em] text-[#0A0A0A]">
              IMAGE / CAD RENDER - TO BE ADDED
            </span>
          </div>
        )}
        <div className="p-6 lg:p-8 flex flex-col flex-1">
          <h3 className="font-syne text-xl lg:text-2xl font-semibold text-[#0A0A0A] group-hover:text-[#0A0A0A] transition-colors">
            {project.title}
          </h3>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5">
            {project.metrics.map((m) => (
              <span key={m} className="font-mono text-[0.6875rem] tracking-wider text-[#0A0A0A]">
                {m}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm text-[#0A0A0A] leading-relaxed flex-1">{project.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[0.625rem] tracking-widest text-[#0A0A0A] border border-line px-2.5 py-1"
              >
                {tag.toUpperCase()}
              </span>
            ))}
          </div>
          <div className="mt-5 pt-5 border-t border-line/60 flex flex-wrap gap-3">
            <Link
              data-testid={`${project.id}-read-more`}
              to={`/projects/${project.slug}`}
              className="flex items-center gap-2 font-mono text-[0.625rem] tracking-[0.2em] text-[#0A0A0A] border border-line px-3.5 py-2 hover:border-cyanic hover:text-[#0A0A0A] transition-colors"
            >
              READ MORE
              <ArrowRight size={12} />
            </Link>
            {project.links && project.links.map((link) => (
              <a
                key={link.url}
                data-testid={`${project.id}-link-${link.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                href={link.url}
                target={link.url.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="font-mono text-[0.625rem] tracking-[0.2em] text-[#0A0A0A] border border-cyanic/40 px-3.5 py-2 hover:bg-cyanic hover:text-obsidian transition-colors"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>
      </article>
  );

  if (!reveal) {
    return <div className={className}>{card}</div>;
  }

  return (
    <Reveal delay={index * 0.1} className={className}>
      {card}
    </Reveal>
  );
}

function DfmaSlider({ projects }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(2);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setVisible(media.matches ? 2 : 1);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const maxIndex = Math.max(0, projects.length - visible);
  const safeIndex = Math.min(index, maxIndex);
  const canPrev = safeIndex > 0;
  const canNext = safeIndex < maxIndex;

  useEffect(() => {
    setIndex((current) => Math.min(current, maxIndex));
  }, [maxIndex]);

  return (
    <Reveal>
      <div className="flex items-center justify-end gap-3 mb-6">
        <button
          type="button"
          data-testid="dfma-prev"
          aria-label="Previous DFMA project"
          disabled={!canPrev}
          onClick={() => setIndex((current) => Math.max(0, Math.min(current, maxIndex) - 1))}
          className="flex items-center justify-center w-11 h-11 border border-line text-[#0A0A0A] hover:border-cyanic disabled:opacity-30 disabled:hover:border-line transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          data-testid="dfma-next"
          aria-label="Next DFMA project"
          disabled={!canNext}
          onClick={() => setIndex((current) => Math.min(maxIndex, Math.min(current, maxIndex) + 1))}
          className="flex items-center justify-center w-11 h-11 border border-line text-[#0A0A0A] hover:border-cyanic disabled:opacity-30 disabled:hover:border-line transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${safeIndex * (100 / visible)}%)` }}
        >
          {projects.map((project, projectIndex) => (
            <div
              key={project.id}
              className="shrink-0 px-3 lg:px-4"
              style={{ width: `${100 / visible}%` }}
            >
              <ProjectCard project={project} index={projectIndex} reveal={false} />
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const dfmaProjects = PROJECTS.filter((project) => project.series === "dfma");

  return (
    <section data-testid="projects-section" className="px-4 sm:px-8 lg:px-12 py-24 lg:py-32 bg-panel/40 border-y border-line/50">
      <div className="mx-auto max-w-7xl">
        <div data-testid="dfma-redesigns">
          <Reveal>
            <div className="mb-10 lg:mb-14">
              <div className="flex items-center gap-4 mb-5">
                <span className="font-mono text-xs tracking-[0.3em] text-[#0A0A0A]">SERIES</span>
                <span className="h-px flex-1 max-w-24 bg-line" />
                <span className="font-mono text-xs tracking-[0.3em] text-[#0A0A0A] uppercase">DFMA</span>
              </div>
              <h3 className="font-syne text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#0A0A0A]">
                DFMA Redesigns
              </h3>
              <p className="mt-5 max-w-3xl text-base text-[#0A0A0A] leading-relaxed">
                This series takes everyday products and redesigns them to be easier to manufacture and assemble. I model how each product is built, then change the parts and fasteners so assembly takes fewer steps, while the product still looks and works the same for the person using it.
              </p>
            </div>
          </Reveal>
          <DfmaSlider projects={dfmaProjects} />
        </div>
        <div id="projects" className="mt-20 lg:mt-28">
          <SectionHeading
            index="04 //"
            title="Projects"
            testid="projects-heading"
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {PROJECTS.filter((project) => project.series !== "dfma").map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                className={project.span === "wide" ? "lg:col-span-2" : undefined}
              />
            ))}
          </div>
        </div>
        <Reveal delay={0.2}>
          <p className="mt-10 font-mono text-xs tracking-[0.25em] text-[#0A0A0A] text-center">
            MORE PROJECTS & CAD FILES AVAILABLE ON REQUEST
          </p>
        </Reveal>
      </div>
    </section>
  );
}
