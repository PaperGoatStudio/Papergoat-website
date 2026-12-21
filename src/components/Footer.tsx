import React, { useState, useRef, useEffect } from 'react';
import { Check, Copy } from 'lucide-react';
import { STUDIO_INFO } from '../data/projects';
import type { SiteCopy } from '../data/i18n';

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: 'https://github.com/papergoat',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.95c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
      </svg>
    ),
  },
  {
    name: 'X (Twitter)',
    href: 'https://x.com/papergoat',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[17px] h-[17px]" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/company/papergoat',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/papergoat',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
      </svg>
    ),
  },
] as const;

interface FooterProps {
  copy: SiteCopy['contact'];
}

export function Footer({ copy }: FooterProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(STUDIO_INFO.email);
      }
    } catch {
      // Clipboard API may be restricted in headless contexts; still acknowledge intent cleanly
    }

    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2600);
  };

  return (
    <footer id="kontakt" className="border-t border-[#22201E] bg-[#0E0E0F]">
      <div className="max-w-6xl mx-auto px-6 md:px-10 pt-24 pb-12 md:pt-28 md:pb-14">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#C88C5D]">{copy.kicker}</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F1EC] text-balance">
            {copy.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A8A29A]">{copy.body}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="text-xl sm:text-2xl font-display font-semibold tracking-tight text-[#F4F1EC] hover:text-[#E3794B] transition-colors duration-150 underline decoration-[#C88C5D]/40 underline-offset-8 hover:decoration-[#E3794B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96838] rounded-sm"
            >
              {STUDIO_INFO.email}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={copied ? copy.copiedAriaLabel : copy.copyAriaLabel}
              className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#D6D0C8] bg-[#171619] hover:bg-[#1E1D20] border border-[#2D2A27] hover:border-[#C88C5D]/60 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96838]"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#D96838]" aria-hidden="true" />
                  <span>{copy.copiedLabel}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#C88C5D]" aria-hidden="true" />
                  <span>{copy.copyLabel}</span>
                </>
              )}
            </button>
          </div>
          <p role="status" aria-live="polite" className="sr-only">
            {copied
              ? `${copy.copiedStatusPrefix} ${STUDIO_INFO.email} ${copy.copiedStatusSuffix}`
              : ''}
          </p>
        </div>

        <div className="mt-20 pt-8 border-t border-[#1F1D1B] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-1" aria-label={copy.socialAriaLabel}>
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy.socialPrefix} ${item.name}`}
                className="inline-flex items-center justify-center w-10 h-10 text-[#9B948B] hover:text-[#E3794B] rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96838]"
              >
                {item.icon}
              </a>
            ))}
          </div>

          <p className="text-sm text-[#8C857D]">© {STUDIO_INFO.name}</p>
        </div>
      </div>
    </footer>
  );
}
