import {
  academy,
  footerContent,
  personalInfo,
  socialLinks,
} from '../data/portfolioData';

// Load the footer background image eagerly; fall back to a CSS glow if missing.
const footerBgModules = import.meta.glob('../assets/footer/footer-bg.*', {
  eager: true,
  import: 'default',
});
const footerBgSrc = Object.values(footerBgModules)[0] || null;

const SOCIAL_ENTRIES = [
  { key: 'instagram', label: 'Instagram' },
  { key: 'youtube', label: 'YouTube' },
  { key: 'linkedin', label: 'LinkedIn' },
  { key: 'github', label: 'GitHub' },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const activeSocials = SOCIAL_ENTRIES.filter(({ key }) =>
    Boolean(socialLinks[key])
  );
  const navLinks = footerContent.navLinks || [];

  const backgroundStyle = footerBgSrc
    ? {
        backgroundImage: `url("${footerBgSrc}")`,
        backgroundPosition: 'center bottom',
        backgroundSize: '160%',
        backgroundRepeat: 'no-repeat',
      }
    : {
        backgroundImage:
          'radial-gradient(ellipse 70% 55% at 50% 100%, rgba(120,220,40,0.35) 0%, rgba(120,220,40,0.08) 45%, rgba(0,0,0,0) 75%)',
      };

  return (
    <footer
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-black px-6 pb-8 pt-20 text-white md:px-16 md:pb-10 md:pt-28"
      style={backgroundStyle}
    >
      {/* Solid black top fading to transparent bottom so the green wave glows subtly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-black/70 to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-between gap-16 md:gap-20">
        {/* Top content: email + nav on left, CTA on right */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-start">
          <div className="flex flex-col items-start">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
              {footerContent.connectLabel}
            </p>

            <a
              href={`mailto:${personalInfo.email}`}
              className="break-all text-[clamp(1.4rem,4vw,3rem)] font-semibold leading-tight tracking-tight text-white/95 transition-colors duration-300 hover:text-[#CCFF00] sm:break-normal"
            >
              {personalInfo.email}
            </a>

            {navLinks.length > 0 ? (
              <nav
                aria-label="Footer navigation"
                className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-zinc-400 md:text-base"
              >
                {navLinks.map((link, idx) => (
                  <span key={link.href} className="inline-flex items-center gap-3">
                    <a
                      href={link.href}
                      className="transition-colors duration-300 hover:text-white"
                    >
                      {link.label}
                    </a>
                    {idx < navLinks.length - 1 ? (
                      <span aria-hidden="true" className="text-zinc-600">
                        ·
                      </span>
                    ) : null}
                  </span>
                ))}
              </nav>
            ) : null}
          </div>

          <div className="flex flex-col items-start md:items-end md:text-right">
            <h2 className="text-2xl font-semibold tracking-tight text-white md:text-4xl">
              {footerContent.ctaHeading}
            </h2>

            <p className="mt-3 max-w-sm text-sm font-light leading-relaxed text-zinc-400 md:text-base">
              {footerContent.ctaText}
            </p>

            <a
              href="#contact"
              className="mt-7 inline-block rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-zinc-200"
            >
              {footerContent.ctaLabel}
            </a>
          </div>
        </div>

        {/* Social links row + signature brand typography + legal bottom bar */}
        <div className="flex flex-col gap-10 md:gap-12">
          {activeSocials.length > 0 ? (
            <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-7">
              {activeSocials.map(({ key, label }) => (
                <a
                  key={key}
                  href={socialLinks[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold tracking-wide text-zinc-300 transition-colors duration-300 hover:text-[#CCFF00] md:text-base"
                >
                  {label}
                </a>
              ))}
            </div>
          ) : null}

          {/* Huge centered agency-style brand signature */}
          <p
            aria-label={personalInfo.brandName}
            className="select-none text-center text-[11.5vw] font-bold uppercase leading-[0.88] tracking-tighter text-white md:whitespace-nowrap md:text-[12vw]"
          >
            {personalInfo.brandName}
          </p>

          {/* Bottom copyright, TAP Academy credit, and minimal legal links */}
          <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
            <p className="leading-relaxed">
              © {CURRENT_YEAR} {personalInfo.name}. All Rights Reserved.{' '}
              <span className="text-zinc-500">
                Trained at{' '}
                <a
                  href={academy.url}
                  target="_blank"
                  rel="noopener"
                  className="underline decoration-zinc-600 underline-offset-4 transition-colors duration-300 hover:text-white hover:decoration-white"
                >
                  {academy.name}
                </a>
              </span>
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#home"
                className="transition-colors duration-300 hover:text-white"
              >
                Privacy policy
              </a>
              <a
                href="#home"
                className="transition-colors duration-300 hover:text-white"
              >
                Terms and conditions
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
