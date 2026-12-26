import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  contactContent,
  emailjsConfig,
  personalInfo,
  socialLinks,
} from '../data/portfolioData';

// Register ScrollTrigger once at module scope.
gsap.registerPlugin(ScrollTrigger);

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

const SOCIAL_ITEMS = [
  { key: 'instagram', label: 'Instagram', Icon: InstagramIcon },
  { key: 'youtube', label: 'YouTube', Icon: YouTubeIcon },
  { key: 'linkedin', label: 'LinkedIn', Icon: LinkedInIcon },
  { key: 'github', label: 'GitHub', Icon: GitHubIcon },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const statusTimerRef = useRef(null);

  const [status, setStatus] = useState('idle');

  const activeSocials = SOCIAL_ITEMS.filter(({ key }) =>
    Boolean(socialLinks[key])
  );

  // Clear any pending status reset timer when unmounting.
  useEffect(() => {
    return () => {
      if (statusTimerRef.current !== null) {
        window.clearTimeout(statusTimerRef.current);
      }
    };
  }, []);

  // Scroll-triggered entrance timeline (play once).
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      const heading = sectionEl.querySelector('[data-contact-heading]');
      const infoItems = sectionEl.querySelectorAll('[data-contact-info]');
      const socialButtons = sectionEl.querySelectorAll('[data-contact-social]');
      const fields = sectionEl.querySelectorAll('[data-contact-field]');
      const submitBtn = sectionEl.querySelector('[data-contact-submit]');

      const allTargets = [
        heading,
        ...infoItems,
        ...socialButtons,
        ...fields,
        submitBtn,
      ].filter(Boolean);

      if (prefersReducedMotion) {
        gsap.set(allTargets, { opacity: 1, y: 0, scale: 1 });
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 70%',
          once: true,
        },
      });

      if (heading) {
        tl.fromTo(
          heading,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 0.9 }
        );
      }

      if (infoItems.length > 0) {
        tl.fromTo(
          infoItems,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 },
          '-=0.55'
        );
      }

      if (socialButtons.length > 0) {
        tl.fromTo(
          socialButtons,
          { opacity: 0, scale: 0.75 },
          { opacity: 1, scale: 1, duration: 0.55, stagger: 0.08 },
          '-=0.45'
        );
      }

      if (fields.length > 0) {
        tl.fromTo(
          fields,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.08 },
          '-=0.55'
        );
      }

      if (submitBtn) {
        tl.fromTo(
          submitBtn,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.35'
        );
      }
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  const scheduleStatusReset = () => {
    if (statusTimerRef.current !== null) {
      window.clearTimeout(statusTimerRef.current);
    }
    statusTimerRef.current = window.setTimeout(() => {
      setStatus('idle');
      statusTimerRef.current = null;
    }, 4000);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formEl = formRef.current;
    if (!formEl || status === 'sending') return;

    setStatus('sending');

    const { serviceId, templateId, publicKey } = emailjsConfig;
    const isConfigured =
      Boolean(serviceId) &&
      Boolean(templateId) &&
      Boolean(publicKey) &&
      serviceId !== 'YOUR_EMAILJS_SERVICE_ID' &&
      templateId !== 'YOUR_EMAILJS_TEMPLATE_ID' &&
      publicKey !== 'YOUR_EMAILJS_PUBLIC_KEY';

    if (!isConfigured) {
      const formData = new FormData(formEl);
      const userName = String(formData.get('user_name') || '').trim();
      const userEmail = String(formData.get('user_email') || '').trim();
      const userPhone = String(formData.get('user_phone') || '').trim();
      const subject =
        String(formData.get('subject') || '').trim() ||
        `Portfolio inquiry from ${userName || 'Visitor'}`;
      const message = String(formData.get('message') || '').trim();

      const bodyLines = [
        `From: ${userName}`,
        `Email: ${userEmail}`,
        userPhone ? `Phone: ${userPhone}` : null,
        '',
        message,
      ].filter((line) => line !== null);

      const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

      window.open(mailtoUrl, '_blank', 'noopener,noreferrer');
      formEl.reset();
      setStatus('success');
      scheduleStatusReset();
      return;
    }

    try {
      const emailjs = await import('@emailjs/browser');
      await emailjs.sendForm(serviceId, templateId, formEl, publicKey);
      formEl.reset();
      setStatus('success');
    } catch (error) {
      console.error('Failed to send contact message:', error);
      setStatus('error');
    } finally {
      scheduleStatusReset();
    }
  };

  const inputClasses =
    'w-full rounded-[10px] border border-transparent bg-[#111] px-4 py-3.5 text-sm text-white placeholder-zinc-600 transition-all duration-300 focus:border-white/25 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/20';

  const labelClasses =
    'mb-2 block text-xs font-medium tracking-wide text-zinc-400';

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#050505] px-6 py-24 text-white md:px-16 md:py-32"
    >
      {/* Subtle diffused neon-green horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55vh]"
        style={{
          background:
            'radial-gradient(ellipse 65% 70% at 50% 100%, rgba(120,200,40,0.18) 0%, rgba(120,200,40,0.06) 40%, rgba(5,5,5,0) 75%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-start gap-16 md:grid-cols-[2fr_3fr] md:gap-12 lg:gap-24">
        {/* Left column: heading, contact info, social buttons */}
        <div className="flex flex-col">
          <h2
            data-contact-heading
            className="text-[clamp(3rem,9vw,6.5rem)] font-black uppercase leading-[0.9] tracking-tighter"
            style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.6))' }}
          >
            <span className="bg-gradient-to-b from-[#ffffff] via-[#d4d4d8] to-[#52525b] bg-clip-text text-transparent">
              {contactContent.heading}
            </span>
          </h2>

          <div className="mt-12 space-y-8 md:mt-16">
            <div data-contact-info>
              <p className="mb-1.5 text-xs uppercase tracking-[0.2em] text-zinc-500">
                Email:
              </p>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-lg font-light tracking-wide text-white transition-colors duration-300 hover:text-[#CCFF00] md:text-xl"
              >
                {personalInfo.email}
              </a>
            </div>

            {personalInfo.phone ? (
              <div data-contact-info>
                <p className="mb-1.5 text-xs uppercase tracking-[0.2em] text-zinc-500">
                  Phone:
                </p>
                <a
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                  className="text-lg font-light tracking-wide text-white transition-colors duration-300 hover:text-[#CCFF00] md:text-xl"
                >
                  {personalInfo.phone}
                </a>
              </div>
            ) : null}

            {activeSocials.length > 0 ? (
              <div data-contact-info className="pt-2">
                <p className="mb-4 text-xs uppercase tracking-[0.2em] text-zinc-500">
                  {contactContent.followLabel}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  {activeSocials.map(({ key, label, Icon }) => (
                    <a
                      key={key}
                      data-contact-social
                      href={socialLinks[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-white/30 hover:bg-white/10 hover:text-[#CCFF00] hover:shadow-[0_0_24px_rgba(204,255,0,0.2)]"
                    >
                      <Icon />
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* Right column: minimalist dark contact form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="w-full space-y-6"
          noValidate={false}
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div data-contact-field>
              <label htmlFor="user_name" className={labelClasses}>
                Your Name
              </label>
              <input
                id="user_name"
                name="user_name"
                type="text"
                required
                placeholder="Your full name"
                className={inputClasses}
              />
            </div>

            <div data-contact-field>
              <label htmlFor="user_email" className={labelClasses}>
                Email address
              </label>
              <input
                id="user_email"
                name="user_email"
                type="email"
                required
                placeholder="Your email address"
                className={inputClasses}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div data-contact-field>
              <label htmlFor="user_phone" className={labelClasses}>
                Phone
              </label>
              <input
                id="user_phone"
                name="user_phone"
                type="tel"
                placeholder="Your phone number"
                className={inputClasses}
              />
            </div>

            <div data-contact-field>
              <label htmlFor="subject" className={labelClasses}>
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Subject"
                className={inputClasses}
              />
            </div>
          </div>

          <div data-contact-field>
            <label htmlFor="message" className={labelClasses}>
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              placeholder="Write something...."
              className={`${inputClasses} resize-none`}
            />
          </div>

          <div data-contact-submit className="space-y-3 pt-1">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-[9px] bg-white px-6 py-3.5 text-sm font-semibold text-black transition-colors duration-300 hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === 'sending' ? (
                <>
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black"
                  />
                  <span>Sending...</span>
                </>
              ) : (
                <span>Send Message</span>
              )}
            </button>

            <p
              role="status"
              aria-live="polite"
              className="min-h-[1.25rem] text-center text-sm"
            >
              {status === 'success' ? (
                <span className="text-emerald-400">
                  Message sent successfully!
                </span>
              ) : status === 'error' ? (
                <span className="text-red-400">
                  Something went wrong. Please try again or email directly.
                </span>
              ) : null}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
