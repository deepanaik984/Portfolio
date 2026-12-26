import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { servicesContent } from '../data/portfolioData';

// Register ScrollTrigger once at module scope.
gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  const [openIndex, setOpenIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  // Track mobile breakpoint on resize so hover-only accents stay disabled on small screens.
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll-triggered entrance for the top-right editorial heading.
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const headingEl = headingRef.current;
    if (!sectionEl || !headingEl) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(headingEl, { y: 0, opacity: 1 });
        return;
      }

      gsap.fromTo(
        headingEl,
        { y: -100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingEl,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  // Recalculate downstream ScrollTrigger positions after accordion expand/collapse.
  useEffect(() => {
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 520);
    return () => window.clearTimeout(refreshTimer);
  }, [openIndex]);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const items = servicesContent.items || [];
  const headingLines = servicesContent.headingLines || [];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="w-full overflow-hidden bg-[#050505] py-24 text-white md:py-32"
    >
      {/* Top-right giant editorial heading */}
      <div className="mb-14 px-6 md:mb-20 md:px-12">
        <h2
          ref={headingRef}
          className="ml-auto text-right text-[2.4rem] font-black uppercase leading-[0.88] tracking-tighter sm:text-[4rem] md:text-[7rem] xl:text-[8rem]"
          style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.6))' }}
        >
          {headingLines.map((line, idx) => (
            <span
              key={`${line}-${idx}`}
              className="block bg-gradient-to-b from-[#ffffff] via-[#d4d4d8] to-[#52525b] bg-clip-text text-transparent"
            >
              {line}
            </span>
          ))}
        </h2>
      </div>

      {/* Full-width Swiss-editorial accordion */}
      <div className="w-full border-t border-white/20">
        {items.map((service, index) => {
          const isOpen = openIndex === index;
          const numberLabel = String(index + 1).padStart(2, '0');
          const panelId = `service-panel-${index}`;

          const rowColorClasses = isOpen
            ? 'bg-[#CCFF00] text-black'
            : isMobile
              ? 'bg-[#050505] text-white'
              : 'bg-[#050505] text-white md:hover:bg-[#CCFF00] md:hover:text-black';

          const arrowColorClasses = isOpen
            ? 'text-black -rotate-45'
            : isMobile
              ? 'text-[#CCFF00] rotate-45'
              : 'text-[#CCFF00] rotate-45 md:group-hover:text-black';

          const bulletColorClasses = isOpen
            ? 'bg-black'
            : isMobile
              ? 'bg-[#CCFF00]'
              : 'bg-[#CCFF00] md:group-hover:bg-black';

          return (
            <div
              key={`${service.title}-${index}`}
              className={`group w-full border-b border-white/20 transition-colors duration-300 ${rowColorClasses}`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-7 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF00] focus-visible:ring-inset md:gap-8 md:px-12 md:py-10"
              >
                {/* Fixed-width service number */}
                <span className="w-8 shrink-0 text-xs font-medium tracking-widest opacity-75 md:w-14 md:text-sm">
                  {numberLabel}
                </span>

                {/* Large uppercase title (single line with ellipsis on mobile) */}
                <span className="min-w-0 flex-1 truncate text-[1.1rem] font-light uppercase tracking-tight sm:text-2xl md:whitespace-normal md:text-[3rem] md:leading-tight">
                  {service.title}
                </span>

                {/* Minimal outlined diagonal arrow */}
                <svg
                  viewBox="0 0 46 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  aria-hidden="true"
                  className={`h-4 w-6 shrink-0 transition-all duration-300 md:h-6 md:w-10 ${arrowColorClasses}`}
                >
                  <path d="M2 12h42M34 3l10 9-10 9" />
                </svg>
              </button>

              {/* Smooth grid-rows accordion reveal */}
              <div
                id={panelId}
                aria-hidden={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                  isOpen
                    ? 'grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-8 pt-1 md:px-12 md:pb-12 md:pl-[calc(3rem+3.5rem+2rem)]">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
                      {/* Left column: capability list */}
                      <ul className="space-y-3">
                        {(service.capabilities || []).map((capability) => (
                          <li
                            key={capability}
                            className="flex items-start gap-3 text-sm font-light leading-relaxed md:text-base"
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-2 h-2 w-2 shrink-0 transition-colors duration-300 ${bulletColorClasses}`}
                            />
                            <span>{capability}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Right column: description + optional CTA button */}
                      <div className="flex flex-col items-start gap-8">
                        <p className="max-w-xl text-sm font-light leading-relaxed md:text-base">
                          {service.description}
                        </p>

                        {service.cta ? (
                          <div className="relative inline-block">
                            {/* Four corner registration marks */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -left-1.5 -top-1.5 h-2.5 w-2.5 border-l-2 border-t-2 border-current"
                            />
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -right-1.5 -top-1.5 h-2.5 w-2.5 border-r-2 border-t-2 border-current"
                            />
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-2.5 w-2.5 border-b-2 border-l-2 border-current"
                            />
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-2.5 w-2.5 border-b-2 border-r-2 border-current"
                            />

                            <a
                              href={service.cta.href}
                              tabIndex={isOpen ? 0 : -1}
                              className="inline-block bg-black px-10 py-3 text-xs font-bold uppercase tracking-widest text-[#CCFF00] transition-opacity duration-300 hover:opacity-85"
                            >
                              {service.cta.label}
                            </a>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
