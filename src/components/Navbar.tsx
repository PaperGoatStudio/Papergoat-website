import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { PapergoatLogo } from './PapergoatLogo';
import { NAV_ITEMS } from '../data/projects';

export function Navbar() {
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
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          aria-label="Papergoat — strona główna"
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96838] rounded-md py-1"
        >
          <PapergoatLogo />
        </a>

        <nav aria-label="Nawigacja główna" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#B8B1A8] hover:text-[#F4F1EC] transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-full after:bg-[#D96838] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96838] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'}
          className="md:hidden cursor-pointer inline-flex items-center justify-center w-11 h-11 -mr-2 text-[#D4CEC6] hover:text-[#F4F1EC] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96838] transition-colors"
        >
          {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Nawigacja mobilna"
          className="md:hidden border-t border-[#22201E] bg-[#121214]"
        >
          <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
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
