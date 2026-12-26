import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projectsContent } from '../data/portfolioData';

// Register ScrollTrigger once at module scope.
gsap.registerPlugin(ScrollTrigger);

// Eagerly load any project screenshots placed in src/assets/projects/.
const projectAssetModules = import.meta.glob(
  '../assets/projects/*.{png,jpg,jpeg,webp,svg}',
  { eager: true, import: 'default' }
);

// Build a lookup table keyed by file base name (e.g. "project-1").
const projectImageMap = Object.entries(projectAssetModules).reduce(
  (acc, [path, src]) => {
    const match = path.match(/\/([^/]+)\.[^.]+$/);
    if (match) acc[match[1]] = src;
    return acc;
  },
  {}
);

// Render a single title line, turning *wrapped* words into lowercase light italic serif gray.
function renderTitleLine(line) {
  const parts = line.split(/(\*[^*]+\*)/g).filter(Boolean);
  return parts.map((part, idx) => {
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <span
          key={`${part}-${idx}`}
          className="font-[family-name:var(--font-serif-accent)] font-light italic lowercase tracking-normal text-[#9CA3AF]"
        >
          {part.slice(1, -1)}
        </span>
      );
    }
    return <span key={`${part}-${idx}`}>{part}</span>;
  });
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export default function Projects({ onCtaClick }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      const articles = sectionEl.querySelectorAll('[data-project-row]');

      articles.forEach((article) => {
        const targets = [
          article.querySelector('[data-anim-image]'),
          article.querySelector('[data-anim-number]'),
          article.querySelector('[data-anim-title]'),
          article.querySelector('[data-anim-desc]'),
          article.querySelector('[data-anim-actions]'),
        ].filter(Boolean);

        if (prefersReducedMotion) {
          gsap.set(targets, { opacity: 1, y: 0 });
          return;
        }

        // Image reveals first, followed by number, title, description, and buttons.
        gsap.fromTo(
          targets,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: {
              trigger: article,
              start: 'top 80%',
              once: true,
            },
          }
        );
      });
    }, sectionEl);

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);

    return () => {
      window.removeEventListener('load', handleLoad);
      ctx.revert();
    };
  }, []);

  const items = projectsContent.items || [];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="w-full overflow-hidden bg-[#050505] px-6 pb-24 pt-20 text-white md:px-16"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        {/* Section header: giant title left, description + pill button right */}
        <div className="mb-20 flex flex-col gap-8 border-b border-white/20 pb-12 md:mb-28 md:flex-row md:items-end md:justify-between md:pb-16">
          <h2 className="text-[36px] leading-[0.95] tracking-tighter sm:text-[48px] md:text-[72px] xl:text-[96px]">
            <span className="bg-gradient-to-b from-[#ffffff] via-[#d4d4d8] to-[#52525b] bg-clip-text font-black uppercase text-transparent">
              {projectsContent.headingMain}
            </span>{' '}
            <span className="font-[family-name:var(--font-serif-accent)] font-light italic lowercase tracking-normal text-zinc-300">
              {projectsContent.headingAccent}
            </span>
          </h2>

          <div className="flex max-w-[400px] flex-col items-start gap-6">
            <p className="text-sm font-light leading-relaxed text-[#9CA3AF] md:text-base">
              {projectsContent.description}
            </p>

            {projectsContent.readMore ? (
              <a
                href={projectsContent.readMore.href}
                onClick={() => onCtaClick?.('read-more', null)}
                className="inline-flex items-center gap-2 rounded-full border border-[#CCFF00] bg-[#CCFF00] px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-black transition-colors duration-300 hover:border-[#b8e600] hover:bg-[#b8e600]"
              >
                <span>{projectsContent.readMore.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : null}
          </div>
        </div>

        {/* Alternating editorial project showcase */}
        <div className="flex flex-col gap-24 md:gap-40">
          {items.map((project, index) => {
            const imageOnLeft = index % 2 === 0;
            const imageSrc = projectImageMap[project.id] || null;
            const hasLiveUrl = Boolean(project.liveUrl);
            const hasGithubUrl = Boolean(project.githubUrl);

            // Mobile keeps DOM order: head -> image -> body.
            // Desktop alternates columns and centers head+body against the spanning image.
            const imagePlacement = imageOnLeft
              ? 'md:col-start-1 md:row-start-1 md:row-span-2'
              : 'md:col-start-2 md:row-start-1 md:row-span-2';
            const headPlacement = imageOnLeft
              ? 'md:col-start-2 md:row-start-1 md:self-end'
              : 'md:col-start-1 md:row-start-1 md:self-end';
            const bodyPlacement = imageOnLeft
              ? 'md:col-start-2 md:row-start-2 md:self-start'
              : 'md:col-start-1 md:row-start-2 md:self-start';

            const plainTitle = (project.title || [])
              .map((line) => line.replaceAll('*', ''))
              .join(' ');

            return (
              <article
                key={project.id}
                data-project-row
                className="group grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-16 md:gap-y-6 lg:gap-x-24"
              >
                {/* Head block: number + title */}
                <div className={`flex flex-col gap-4 ${headPlacement}`}>
                  <span
                    data-anim-number
                    className="text-sm font-bold uppercase tracking-[0.3em] text-[#CCFF00]"
                  >
                    {project.number}
                  </span>

                  <h3
                    data-anim-title
                    className="text-[clamp(1.9rem,6vw,4rem)] font-extrabold uppercase leading-[1.05] tracking-tighter text-white"
                  >
                    {(project.title || []).map((line, lineIdx) => (
                      <span key={`${project.id}-line-${lineIdx}`} className="block">
                        {renderTitleLine(line)}
                      </span>
                    ))}
                  </h3>
                </div>

                {/* Image block: 16:10 frame with hover zoom */}
                <div
                  data-anim-image
                  className={`aspect-[16/10] w-full overflow-hidden rounded-[3px] bg-zinc-900 ${imagePlacement}`}
                >
                  {imageSrc ? (
                    <img
                      src={imageSrc}
                      alt={plainTitle}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-90 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-6 text-center transition-all duration-700 ease-out group-hover:scale-105">
                      <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#CCFF00]/80">
                        {project.id}
                      </span>
                      <span className="mt-2 text-xs text-zinc-500">
                        Add src/assets/projects/{project.id}.png
                      </span>
                    </div>
                  )}
                </div>

                {/* Body block: description + action pills */}
                <div className={`flex flex-col items-start ${bodyPlacement}`}>
                  <p
                    data-anim-desc
                    className="mb-8 max-w-[500px] text-sm font-light leading-relaxed text-[#9CA3AF] md:text-base md:leading-[1.7]"
                  >
                    {project.description}
                  </p>

                  <div
                    data-anim-actions
                    className="flex flex-wrap items-center gap-3"
                  >
                    {hasLiveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => onCtaClick?.('live', project)}
                        className="inline-flex items-center gap-2 rounded-full border border-[#CCFF00] bg-[#CCFF00] px-6 py-2.5 text-xs font-medium text-black transition-colors duration-300 hover:border-[#b8e600] hover:bg-[#b8e600] md:text-sm"
                      >
                        <span>Live Demo</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onCtaClick?.('live', project)}
                        title="Live demo not added yet"
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#CCFF00] bg-[#CCFF00] px-6 py-2.5 text-xs font-medium text-black opacity-75 transition-all duration-300 hover:border-[#b8e600] hover:bg-[#b8e600] hover:opacity-100 md:text-sm"
                      >
                        <span>Live Demo</span>
                        <span aria-hidden="true">↗</span>
                      </button>
                    )}

                    {hasGithubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => onCtaClick?.('github', project)}
                        className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-transparent px-6 py-2.5 text-xs font-medium text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-black md:text-sm"
                      >
                        <GitHubIcon />
                        <span>GitHub</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
