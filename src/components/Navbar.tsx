import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { PapergoatLogo } from './PapergoatLogo';
import type { Locale, SiteCopy } from '../data/i18n';

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  copy: SiteCopy['nav'];
}

function LanguageSwitch({
  locale,
  onLocaleChange,
  ariaLabel,
}: {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex items-center gap-1 text-xs font-medium tracking-wider shrink-0"
    >
      <button
        type="button"
        onClick={() => onLocaleChange('pl')}
        aria-pressed={locale === 'pl'}
        aria-label="Polski"
        className={`cursor-pointer px-2 py-2 rounded-sm transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96838] ${
          locale === 'pl'
            ? 'text-[#F4F1EC] font-semibold underline decoration-[#D96838] decoration-2 underline-offset-4'
            : 'text-[#8C857D] hover:text-[#D4CEC6]'
        }`}
      >
        PL
      </button>
      <span className="text-[#4B4742] select-none" aria-hidden="true">
        /
      </span>
      <button
        type="button"
        onClick={() => onLocaleChange('en')}
        aria-pressed={locale === 'en'}
        aria-label="English"
        className={`cursor-pointer px-2 py-2 rounded-sm transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96838] ${
          locale === 'en'
            ? 'text-[#F4F1EC] font-semibold underline decoration-[#D96838] decoration-2 underline-offset-4'
            : 'text-[#8C857D] hover:text-[#D4CEC6]'
        }`}
      >
        EN
      </button>
    </div>
  );
}

export function Navbar({ locale, onLocaleChange, copy }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#0E0E0F]/92 backdrop-blur-md border-b border-[#22201E]">
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#top"
          aria-label={copy.homeLabel}
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96838] rounded-md py-1"
        >
          <PapergoatLogo />
        </a>

        <div className="hidden md:flex items-center gap-8">
          <nav aria-label={copy.mainAriaLabel} className="flex items-center gap-8">
            {copy.items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#B8B1A8] hover:text-[#F4F1EC] transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-full after:bg-[#D96838] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96838] rounded-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <span className="h-4 w-px bg-[#2A2826]" aria-hidden="true" />

          <LanguageSwitch
            locale={locale}
            onLocaleChange={onLocaleChange}
            ariaLabel={copy.languageSwitcherLabel}
          />
        </div>

        <div className="md:hidden flex items-center gap-2 shrink-0">
          <LanguageSwitch
            locale={locale}
            onLocaleChange={onLocaleChange}
            ariaLabel={copy.languageSwitcherLabel}
          />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? copy.closeMenuLabel : copy.openMenuLabel}
            className="cursor-pointer inline-flex items-center justify-center w-11 h-11 -mr-2 text-[#D4CEC6] hover:text-[#F4F1EC] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96838] transition-colors"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label={copy.mobileAriaLabel}
          className="md:hidden border-t border-[#22201E] bg-[#121214]"
        >
          <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
            {copy.items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="min-h-[44px] flex items-center text-base font-medium text-[#D4CEC6] hover:text-[#F4F1EC] transition-colors rounded-md px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96838]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
