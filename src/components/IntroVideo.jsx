import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { introVideo, personalInfo } from '../data/portfolioData';

// Register ScrollTrigger once at module scope.
gsap.registerPlugin(ScrollTrigger);

// Extract a YouTube video ID and detect whether the link is a vertical Short.
function parseYouTubeUrl(url = '') {
  const trimmed = url.trim();
  if (!trimmed) return { id: null, isShort: false };

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    const pathParts = parsed.pathname.split('/').filter(Boolean);

    if (host === 'youtu.be' && pathParts[0]) {
      return { id: pathParts[0], isShort: false };
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      if (parsed.pathname === '/watch') {
        return { id: parsed.searchParams.get('v') || null, isShort: false };
      }
      if (pathParts[0] === 'shorts' && pathParts[1]) {
        return { id: pathParts[1], isShort: true };
      }
      if (pathParts[0] === 'embed' && pathParts[1]) {
        return { id: pathParts[1], isShort: false };
      }
    }
  } catch {
    // Fall back to a lightweight regex if the URL is missing a scheme.
    const match = trimmed.match(
      /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([A-Za-z0-9_-]{6,})/
    );
    if (match) {
      return {
        id: match[1],
        isShort: /\/shorts\//i.test(trimmed),
      };
    }
  }

  return { id: null, isShort: false };
}

export default function IntroVideo() {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const youtubeUrl = introVideo?.youtubeUrl || '';
  const { id: videoId, isShort } = parseYouTubeUrl(youtubeUrl);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const frameEl = frameRef.current;
    if (!sectionEl || !frameEl || !videoId) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(frameEl, { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        frameEl,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: frameEl,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionEl);

    return () => ctx.revert();
  }, [videoId]);

  // Hide the entire section cleanly when no YouTube link is configured.
  if (!youtubeUrl || !videoId) return null;

  const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
  const frameSizeClasses = isShort
    ? 'aspect-[9/16] max-w-sm mx-auto'
    : 'aspect-video max-w-5xl mx-auto';

  return (
    <section
      id="intro"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#050505] px-6 pb-28 pt-24 text-white md:px-12"
    >
      {/* Centered editorial header */}
      <div className="mx-auto mb-12 max-w-4xl text-center md:mb-16">
        {introVideo.badge ? (
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#CCFF00]">
            {introVideo.badge}
          </p>
        ) : null}

        <h2
          className="text-[clamp(2.4rem,7vw,7rem)] font-black uppercase leading-[0.92] tracking-tighter"
          style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.6))' }}
        >
          <span className="bg-gradient-to-b from-[#ffffff] via-[#d4d4d8] to-[#52525b] bg-clip-text text-transparent">
            {introVideo.heading}
          </span>
        </h2>

        {introVideo.description ? (
          <p className="mx-auto mt-5 max-w-2xl text-sm font-light leading-relaxed text-gray-400 md:text-base">
            {introVideo.description}
          </p>
        ) : null}
      </div>

      {/* Lightweight YouTube facade player */}
      <div ref={frameRef} className="w-full">
        <div
          className={`relative w-full overflow-hidden rounded-[3px] border border-white/15 bg-black shadow-[0_30px_80px_rgba(0,0,0,0.7)] ${frameSizeClasses}`}
        >
          {isPlaying ? (
            <iframe
              src={embedUrl}
              title="Self-introduction video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : (
            <>
              <img
                src={thumbnailUrl}
                alt={`${personalInfo.name} self-introduction video`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-black/45 transition-colors duration-300"
              />
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label="Play introduction video"
                className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#CCFF00] text-black shadow-[0_12px_40px_rgba(204,255,0,0.3)] transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="ml-1 h-8 w-8"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </>
          )}
        </div>

        <p className="mt-5 text-center">
          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium tracking-wide text-gray-400 transition-colors duration-300 hover:text-white md:text-sm"
          >
            Watch on YouTube <span aria-hidden="true">↗</span>
          </a>
        </p>
      </div>
    </section>
  );
}
