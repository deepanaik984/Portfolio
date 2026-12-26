import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { heroContent, personalInfo } from '../data/portfolioData';

// Load the hero portrait eagerly; gracefully fall back if missing.
const heroImages = import.meta.glob('../assets/hero/hero-portrait.*', {
  eager: true,
  import: 'default',
});
const heroPortraitSrc = Object.values(heroImages)[0] || null;

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export default function Hero() {
  const startWord = (personalInfo.brandName || '').toUpperCase();
  const finalWord = (heroContent.finalWord || 'PORTFOLIO').toUpperCase();

  // Split the role at the first space: first word bold, remainder light italic.
  const roleParts = (personalInfo.role || '').trim().split(/\s+/);
  const roleFirst = roleParts[0] || '';
  const roleRest = roleParts.slice(1).join(' ');

  const [displayText, setDisplayText] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return finalWord;
    }
    return startWord;
  });

  const titleRef = useRef(null);
  const imageRef = useRef(null);
  const subtitleRef = useRef(null);
  const controlsRef = useRef(null);

  useEffect(() => {
    const titleEl = titleRef.current;
    const imageEl = imageRef.current;
    const subtitleEl = subtitleRef.current;
    const controlsEl = controlsRef.current;

    if (!titleEl || !imageEl || !subtitleEl || !controlsEl) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const targetTop = window.innerWidth < 768 ? '20%' : '45%';

    // Respect reduced motion by showing the finished state immediately.
    if (prefersReducedMotion) {
      gsap.set(titleEl, { top: targetTop });
      gsap.set(imageEl, { y: 0 });
      gsap.set([subtitleEl, controlsEl], { opacity: 1, y: 0 });
      document.body.style.overflow = 'auto';
      return () => {
        document.body.style.overflow = 'auto';
      };
    }

    let isCancelled = false;
    let startTimeoutId = null;
    let pauseTimeoutId = null;
    let scrambleIntervalId = null;
    let introTimeline = null;

    // Lock scrolling while the intro sequence runs.
    document.body.style.overflow = 'hidden';

    // Set initial animation positions.
    gsap.set(titleEl, { top: '50%' });
    gsap.set(imageEl, { y: '100vh' });
    gsap.set([subtitleEl, controlsEl], { opacity: 0, y: 50 });

    const runRevealTimeline = () => {
      if (isCancelled) return;

      const finalTop = window.innerWidth < 768 ? '20%' : '45%';

      introTimeline = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = 'auto';
        },
      });

      introTimeline
        .to(
          titleEl,
          {
            top: finalTop,
            duration: 1.5,
            ease: 'power3.inOut',
          },
          0
        )
        .to(
          imageEl,
          {
            y: 0,
            duration: 1.5,
            ease: 'power3.out',
          },
          0
        )
        .to(
          [subtitleEl, controlsEl],
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power3.out',
            stagger: 0.2,
          },
          0.3
        );
    };

    const startScramble = () => {
      if (isCancelled) return;

      const targetLength = finalWord.length;
      let tick = 0;

      scrambleIntervalId = window.setInterval(() => {
        if (isCancelled) {
          window.clearInterval(scrambleIntervalId);
          return;
        }

        tick += 1;
        // One more character locks in every ~100ms (2 ticks at 50ms each).
        const lockedCount = Math.floor((tick * 50) / 100);

        if (lockedCount >= targetLength) {
          setDisplayText(finalWord);
          window.clearInterval(scrambleIntervalId);
          scrambleIntervalId = null;

          // Brief pause once the word reads PORTFOLIO.
          pauseTimeoutId = window.setTimeout(runRevealTimeline, 400);
          return;
        }

        const nextChars = [];
        for (let i = 0; i < targetLength; i += 1) {
          if (i < lockedCount) {
            nextChars.push(finalWord[i]);
          } else if (finalWord[i] === ' ') {
            nextChars.push(' ');
          } else {
            const randIdx = Math.floor(Math.random() * SCRAMBLE_CHARS.length);
            nextChars.push(SCRAMBLE_CHARS[randIdx]);
          }
        }
        setDisplayText(nextChars.join(''));
      }, 50);
    };

    const beginSequence = () => {
      if (isCancelled) return;
      startTimeoutId = window.setTimeout(startScramble, 1000);
    };

    // Preload the hero image before beginning the intro animation.
    if (heroPortraitSrc) {
      const preload = new Image();
      preload.onload = beginSequence;
      preload.onerror = beginSequence;
      preload.src = heroPortraitSrc;
      if (preload.complete) {
        preload.onload = null;
        preload.onerror = null;
        beginSequence();
      }
    } else {
      beginSequence();
    }

    return () => {
      isCancelled = true;
      if (startTimeoutId !== null) window.clearTimeout(startTimeoutId);
      if (pauseTimeoutId !== null) window.clearTimeout(pauseTimeoutId);
      if (scrambleIntervalId !== null) window.clearInterval(scrambleIntervalId);
      if (introTimeline) introTimeline.kill();
      gsap.killTweensOf([titleEl, imageEl, subtitleEl, controlsEl]);
      document.body.style.overflow = 'auto';
    };
  }, [finalWord]);

  return (
    <header
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-black"
    >
      {/* Subtle radial charcoal-to-black studio backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, #1c1c1f 0%, #0a0a0c 52%, #000000 85%)',
        }}
      />

      {/* Very subtle softening overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/10 backdrop-blur-[2px]"
      />

      {/* Huge metallic editorial heading behind the portrait */}
      <h1
        ref={titleRef}
        aria-label={`${personalInfo.brandName} ${finalWord}`}
        className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-full -translate-x-1/2 -translate-y-1/2 select-none px-4 text-center"
      >
        <span
          aria-hidden="true"
          className="inline-block bg-gradient-to-b from-[#ffffff] via-[#d4d4d8] to-[#52525b] bg-clip-text text-[14vw] font-black uppercase leading-none tracking-tighter text-transparent sm:text-[16vw] md:text-[10rem] 2xl:text-[14rem]"
          style={{
            filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.6))',
          }}
        >
          {displayText}
        </span>
      </h1>

      {/* Bottom-centered portrait wrapper keeps horizontal centering separate from GSAP y */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 z-20 flex -translate-x-1/2 items-end justify-center">
        <div ref={imageRef} className="flex items-end justify-center">
          {heroPortraitSrc ? (
            <img
              src={heroPortraitSrc}
              alt={`${personalInfo.name}, ${personalInfo.role}`}
              className="h-auto max-h-[88vh] w-auto max-w-[72vw] object-contain md:max-w-[500px] xl:max-w-[650px]"
              style={{
                filter: 'drop-shadow(0 24px 48px rgba(0,0,0,0.75))',
              }}
            />
          ) : (
            <div className="mb-12 rounded-xl border border-white/15 bg-black/40 px-6 py-4 text-xs uppercase tracking-widest text-gray-400 backdrop-blur-md">
              Portrait placeholder — add src/assets/hero/hero-portrait.png
            </div>
          )}
        </div>
      </div>

      {/* Subtitle and contact controls floating in front of everything */}
      <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col items-center gap-5 px-6 pb-10 md:flex-row md:items-end md:justify-between md:px-[8%] md:pb-[8%]">
        <p
          ref={subtitleRef}
          className="text-center text-base leading-tight text-white/95 md:text-left md:text-[2.5rem] xl:text-[3.5rem]"
          style={{ textShadow: '0 6px 24px rgba(0,0,0,0.85)' }}
        >
          <span className="font-bold">{roleFirst}</span>
          {roleRest ? (
            <>
              {' '}
              <span className="font-light italic text-zinc-200">{roleRest}</span>
            </>
          ) : null}
        </p>

        <div ref={controlsRef} className="flex items-center gap-3">
          <a
            href="#contact"
            aria-label={`Jump to ${heroContent.ctaLabel} section`}
            className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md transition-all duration-300 hover:border-white/50 hover:bg-white/15"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45"
              aria-hidden="true"
            >
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </a>

          <a
            href="#contact"
            className="rounded-full border border-white/20 bg-black/40 px-8 py-3 text-sm font-medium tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:border-white/50 hover:bg-white/15"
          >
            {heroContent.ctaLabel}
          </a>
        </div>
      </div>
    </header>
  );
}
