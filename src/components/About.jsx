import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { aboutContent, personalInfo, skillRows } from '../data/portfolioData';

// Register ScrollTrigger once at module scope.
gsap.registerPlugin(ScrollTrigger);

// Load the about portrait eagerly; show a placeholder if missing.
const aboutImages = import.meta.glob('../assets/about/about-portrait.*', {
  eager: true,
  import: 'default',
});
const aboutPortraitSrc = Object.values(aboutImages)[0] || null;

// Split the paragraph into word tokens, marking words inside any highlight phrase.
function splitParagraphIntoWords(paragraph, highlights = []) {
  const highlightedIndices = new Set();
  const lowerParagraph = paragraph.toLowerCase();

  for (const phrase of highlights) {
    const target = phrase.trim().toLowerCase();
    if (!target) continue;

    let searchFrom = 0;
    while (searchFrom < lowerParagraph.length) {
      const found = lowerParagraph.indexOf(target, searchFrom);
      if (found === -1) break;
      for (let i = found; i < found + target.length; i += 1) {
        highlightedIndices.add(i);
      }
      searchFrom = found + target.length;
    }
  }

  const tokens = [];
  const wordRegex = /\S+/g;
  let match;

  while ((match = wordRegex.exec(paragraph)) !== null) {
    const word = match[0];
    const start = match.index;
    let isHighlight = false;

    for (let i = start; i < start + word.length; i += 1) {
      if (highlightedIndices.has(i) && /[a-z0-9]/i.test(paragraph[i])) {
        isHighlight = true;
        break;
      }
    }

    tokens.push({ word, isHighlight, key: `${start}-${word}` });
  }

  return tokens;
}

// Repeat each skill row enough times per half so short lists still span wide screens seamlessly.
function buildRepeatedItems(items = []) {
  if (items.length === 0) return [];
  const repeats = Math.max(3, Math.ceil(12 / items.length));
  const list = [];
  for (let r = 0; r < repeats; r += 1) {
    for (let i = 0; i < items.length; i += 1) {
      list.push(items[i]);
    }
  }
  return list;
}

export default function About() {
  const sectionRef = useRef(null);
  const mobileHeadingRef = useRef(null);
  const desktopHeadingRef = useRef(null);
  const cardRef = useRef(null);

  const wordTokens = useMemo(
    () => splitParagraphIntoWords(aboutContent.paragraph || '', aboutContent.highlights || []),
    []
  );

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const mobileHeadingEl = mobileHeadingRef.current;
    const desktopHeadingEl = desktopHeadingRef.current;
    const cardEl = cardRef.current;

    if (!sectionEl || !cardEl) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      const words = cardEl.querySelectorAll('[data-word]');
      const headings = [mobileHeadingEl, desktopHeadingEl].filter(Boolean);

      if (prefersReducedMotion) {
        gsap.set(headings, { opacity: 1, y: 0 });
        gsap.set(words, {
          color: (_, el) => (el.dataset.highlight ? '#ffffff' : '#d4d4d8'),
          opacity: 1,
        });
        return;
      }

      // Progressive word-by-word highlight synced to scroll position.
      if (words.length > 0) {
        gsap.fromTo(
          words,
          { color: '#52525b', opacity: 0.2 },
          {
            color: (_, el) => (el.dataset.highlight ? '#ffffff' : '#d4d4d8'),
            opacity: 1,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: {
              trigger: cardEl,
              start: 'top 85%',
              end: 'bottom 50%',
              scrub: true,
            },
          }
        );
      }
    }, sectionEl);

    // Animate only the visible heading for the current breakpoint so resizing never hides one.
    const mm = gsap.matchMedia();
    if (!prefersReducedMotion) {
      mm.add('(max-width: 1023px)', () => {
        if (!mobileHeadingEl) return;
        gsap.fromTo(
          mobileHeadingEl,
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: mobileHeadingEl,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });

      mm.add('(min-width: 1024px)', () => {
        if (!desktopHeadingEl) return;
        gsap.fromTo(
          desktopHeadingEl,
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: desktopHeadingEl,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }

    // Refresh ScrollTrigger after fonts and images finish affecting layout.
    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);
    const refreshTimeoutId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 600);

    return () => {
      window.removeEventListener('load', handleLoad);
      window.clearTimeout(refreshTimeoutId);
      mm.revert();
      ctx.revert();
    };
  }, []);

  const headingGradientStyle = {
    filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.6))',
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full overflow-x-clip bg-[#050505] text-white"
    >
      {/* Main editorial intro block */}
      <div className="mx-auto flex min-h-screen w-full max-w-[1280px] flex-col justify-center px-6 py-24 md:px-12 lg:py-32">
        {/* Mobile/tablet centered heading */}
        <h2
          ref={mobileHeadingRef}
          className="mb-10 text-center text-[18vw] font-black uppercase leading-[0.85] tracking-tighter sm:text-[8rem] lg:hidden"
          style={headingGradientStyle}
        >
          <span className="bg-gradient-to-b from-[#ffffff] via-[#d4d4d8] to-[#52525b] bg-clip-text text-transparent">
            {aboutContent.heading}
          </span>
        </h2>

        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-end lg:gap-16">
          {/* Left column: portrait cut-out */}
          <div className="flex shrink-0 justify-center lg:justify-start">
            {aboutPortraitSrc ? (
              <img
                src={aboutPortraitSrc}
                alt={`${personalInfo.name} — portrait`}
                className="h-auto w-[190px] object-contain sm:w-[220px] lg:w-[260px]"
                style={{
                  filter: 'drop-shadow(0 30px 50px rgba(0,0,0,0.7))',
                }}
              />
            ) : (
              <div className="flex h-[260px] w-[190px] items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-4 text-center text-xs uppercase tracking-widest text-gray-400 sm:w-[220px] lg:h-[340px] lg:w-[260px]">
                Add src/assets/about/about-portrait.png
              </div>
            )}
          </div>

          {/* Right column: desktop heading + glass description card */}
          <div className="flex w-full flex-col lg:flex-1">
            <h2
              ref={desktopHeadingRef}
              className="mb-6 hidden text-[8rem] font-black uppercase leading-[0.85] tracking-tighter lg:block xl:text-[11rem]"
              style={headingGradientStyle}
            >
              <span className="bg-gradient-to-b from-[#ffffff] via-[#d4d4d8] to-[#52525b] bg-clip-text text-transparent">
                {aboutContent.heading}
              </span>
            </h2>

            <div
              ref={cardRef}
              className="w-full rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_24px_64px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-colors duration-500 hover:bg-white/[0.08] md:p-10"
            >
              <p className="mb-4 text-center text-lg font-semibold text-white md:text-2xl lg:text-left">
                {aboutContent.greeting}
              </p>

              <p className="text-center text-base font-light leading-relaxed md:text-[20px] lg:text-left">
                {wordTokens.map(({ word, isHighlight, key }, index) => (
                  <span key={key}>
                    <span
                      data-word
                      data-highlight={isHighlight ? 'true' : undefined}
                      className={isHighlight ? 'font-semibold' : undefined}
                    >
                      {word}
                    </span>
                    {index < wordTokens.length - 1 ? ' ' : ''}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width bottom technical skills marquee */}
      <div className="w-full overflow-hidden border-t border-white/5 bg-[#030303] py-6 md:py-8">
        <div className="flex flex-col divide-y divide-white/5">
          {skillRows.slice(0, 4).map((row, rowIndex) => {
            const repeated = buildRepeatedItems(row.items);
            // Rows 1 & 3 (index 0, 2) scroll left -> right; rows 2 & 4 scroll right -> left.
            const directionClass =
              rowIndex % 2 === 0 ? 'marquee-right' : 'marquee-left';

            return (
              <div
                key={row.label}
                className="relative flex items-center overflow-hidden py-4 md:py-5"
              >
                {/* Pinned row label with fade so skills slide smoothly behind it */}
                <span
                  className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-4 pr-14 text-[10px] font-semibold uppercase tracking-[0.3em] text-white md:pl-8 md:pr-20 md:text-xs"
                  style={{
                    background:
                      'linear-gradient(to right, #030303 65%, rgba(3, 3, 3, 0) 100%)',
                  }}
                >
                  {row.label}
                </span>

                {/* Right-edge subtle fade */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 md:w-28"
                  style={{
                    background:
                      'linear-gradient(to left, #030303 0%, rgba(3, 3, 3, 0) 100%)',
                  }}
                />

                {/* Seamless duplicated track */}
                <div className={`flex w-max items-center ${directionClass}`}>
                  <div className="flex shrink-0 items-center">
                    {repeated.map((skill, idx) => (
                      <span
                        key={`a-${row.label}-${idx}`}
                        className="flex items-center whitespace-nowrap text-sm font-medium tracking-[0.18em] text-zinc-500 md:text-[18px]"
                      >
                        <span>{skill}</span>
                        <span
                          aria-hidden="true"
                          className="mx-5 text-zinc-700 md:mx-7"
                        >
                          ·
                        </span>
                      </span>
                    ))}
                  </div>

                  <div
                    aria-hidden="true"
                    className="flex shrink-0 items-center"
                  >
                    {repeated.map((skill, idx) => (
                      <span
                        key={`b-${row.label}-${idx}`}
                        className="flex items-center whitespace-nowrap text-sm font-medium tracking-[0.18em] text-zinc-500 md:text-[18px]"
                      >
                        <span>{skill}</span>
                        <span className="mx-5 text-zinc-700 md:mx-7">·</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
