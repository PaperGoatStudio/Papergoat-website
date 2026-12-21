export type Locale = 'pl' | 'en';

export const LOCALE_STORAGE_KEY = 'papergoat-lang';

export interface NavItem {
  label: string;
  href: '#o-nas' | '#projekty' | '#kontakt';
}

export interface PhilosophyPillar {
  index: string;
  title: string;
  description: string;
}

export interface SiteCopy {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    homeLabel: string;
    mainAriaLabel: string;
    mobileAriaLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    languageSwitcherLabel: string;
    items: readonly NavItem[];
  };
  hero: {
    headlineStart: string;
    headlineAccent: string;
    subtitle: string;
    cta: string;
  };
  about: {
    kicker: string;
    heading: string;
    body: string;
    pillars: readonly PhilosophyPillar[];
  };
  projects: {
    kicker: string;
    heading: string;
    lead: string;
    detailsAction: string;
    cardAriaPrefix: string;
    modal: {
      closeAriaLabel: string;
      highlightsHeading: string;
      statusLabel: string;
      closeButton: string;
    };
  };
  contact: {
    kicker: string;
    heading: string;
    body: string;
    copyLabel: string;
    copiedLabel: string;
    copyAriaLabel: string;
    copiedAriaLabel: string;
    copiedStatusPrefix: string;
    copiedStatusSuffix: string;
    socialAriaLabel: string;
    socialPrefix: string;
  };
}

export const SITE_COPY: Record<Locale, SiteCopy> = {
  pl: {
    meta: {
      title: 'Papergoat — Cyfrowe narzędzia napędzane pasją',
      description:
        'Papergoat to niezależne studio deweloperskie tworzące przemyślane aplikacje, gry i rozwiązania webowe, w których liczy się detal i użyteczność.',
    },
    nav: {
      homeLabel: 'Papergoat — strona główna',
      mainAriaLabel: 'Nawigacja główna',
      mobileAriaLabel: 'Nawigacja mobilna',
      openMenuLabel: 'Otwórz menu',
      closeMenuLabel: 'Zamknij menu',
      languageSwitcherLabel: 'Wybór języka',
      items: [
        { label: 'O nas', href: '#o-nas' },
        { label: 'Projekty', href: '#projekty' },
        { label: 'Kontakt', href: '#kontakt' },
      ],
    },
    hero: {
      headlineStart: 'Cyfrowe narzędzia',
      headlineAccent: 'napędzane pasją',
      subtitle:
        'Tworzymy przemyślane aplikacje, gry i rozwiązania webowe, w których liczy się detal i użyteczność.',
      cta: 'Zobacz projekty',
    },
    about: {
      kicker: 'O nas',
      heading: 'Rzemieślnicze podejście do oprogramowania',
      body: 'Papergoat to niezależne studio skupione na tworzeniu spójnych produktów cyfrowych od pierwszych szkiców po gotowe wdrożenie. Niezależnie od tego, czy pracujemy nad mechaniką gry, codzienną aplikacją mobilną, czy lekkim serwisem webowym, traktujemy kod i interfejs z taką samą dbałością — budujemy narzędzia, które są czytelne, precyzyjne i po prostu dobrze działają.',
      pillars: [
        {
          index: '01',
          title: 'Czysta architektura',
          description:
            'Stawiamy na lekki, przewidywalny kod i narzędzia dobrane do problemu, dzięki czemu produkty działają szybko i stabilnie.',
        },
        {
          index: '02',
          title: 'Precyzja detalu',
          description:
            'Każdy ekran, gest i mikrointerakcja mają konkretny cel — eliminujemy zbędny szum, aby uwaga pozostawała na treści.',
        },
        {
          index: '03',
          title: 'Niezależność formatu',
          description:
            'Z równą starannością projektujemy mechaniki gier, codzienne narzędzia mobilne oraz szybkie serwisy webowe.',
        },
      ],
    },
    projects: {
      kicker: 'Portfolio',
      heading: 'Projekty',
      lead: 'Szeroki wachlarz rozwiązań – od wciągającej rozgrywki po narzędzia wspierające codzienną pracę i dostęp do informacji.',
      detailsAction: 'Szczegóły',
      cardAriaPrefix: 'Zobacz szczegóły projektu',
      modal: {
        closeAriaLabel: 'Zamknij szczegóły projektu',
        highlightsHeading: 'Kluczowe założenia',
        statusLabel: 'Status:',
        closeButton: 'Zamknij',
      },
    },
    contact: {
      kicker: 'Kontakt',
      heading: 'Masz pomysł, pytanie lub propozycję współpracy?',
      body: 'Napisz bezpośrednio na adres studia. Odpowiadamy rzeczowo i bez pośredników.',
      copyLabel: 'Kopiuj adres',
      copiedLabel: 'Skopiowano',
      copyAriaLabel: 'Kopiuj adres e-mail',
      copiedAriaLabel: 'Skopiowano adres e-mail',
      copiedStatusPrefix: 'Skopiowano adres',
      copiedStatusSuffix: 'do schowka.',
      socialAriaLabel: 'Media społecznościowe',
      socialPrefix: 'Papergoat na',
    },
  },
  en: {
    meta: {
      title: 'Papergoat — Digital tools driven by passion',
      description:
        'Papergoat is an independent development studio crafting thoughtful apps, games, and web products where detail and usability come first.',
    },
    nav: {
      homeLabel: 'Papergoat — home',
      mainAriaLabel: 'Main navigation',
      mobileAriaLabel: 'Mobile navigation',
      openMenuLabel: 'Open menu',
      closeMenuLabel: 'Close menu',
      languageSwitcherLabel: 'Language switcher',
      items: [
        { label: 'About', href: '#o-nas' },
        { label: 'Projects', href: '#projekty' },
        { label: 'Contact', href: '#kontakt' },
      ],
    },
    hero: {
      headlineStart: 'Digital tools',
      headlineAccent: 'driven by passion',
      subtitle:
        'We craft thoughtful apps, games, and web products where detail and usability come first.',
      cta: 'Explore projects',
    },
    about: {
      kicker: 'About',
      heading: 'Craftsmanship in software',
      body: 'Papergoat is an independent studio focused on building cohesive digital products from early sketches to production launch. Whether we are shaping game mechanics, everyday mobile apps, or lightweight web services, we treat code and interface with the same care — creating tools that are clear, precise, and simply work well.',
      pillars: [
        {
          index: '01',
          title: 'Clean architecture',
          description:
            'We favor lightweight, predictable code and tools chosen for the problem at hand, keeping every product fast and reliable.',
        },
        {
          index: '02',
          title: 'Attention to detail',
          description:
            'Every screen, gesture, and micro-interaction has a clear purpose — we strip away noise so focus stays on the content.',
        },
        {
          index: '03',
          title: 'Format independence',
          description:
            'We bring the same level of rigor to game systems, mobile utilities, and fast web platforms.',
        },
      ],
    },
    projects: {
      kicker: 'Portfolio',
      heading: 'Projects',
      lead: 'A wide spectrum of digital products — from engaging gameplay to tools supporting everyday work and reliable access to information.',
      detailsAction: 'Details',
      cardAriaPrefix: 'View project details for',
      modal: {
        closeAriaLabel: 'Close project details',
        highlightsHeading: 'Key highlights',
        statusLabel: 'Status:',
        closeButton: 'Close',
      },
    },
    contact: {
      kicker: 'Contact',
      heading: 'Have an idea, question, or collaboration in mind?',
      body: 'Write directly to the studio. We respond clearly and without intermediaries.',
      copyLabel: 'Copy address',
      copiedLabel: 'Copied',
      copyAriaLabel: 'Copy email address',
      copiedAriaLabel: 'Email address copied',
      copiedStatusPrefix: 'Copied',
      copiedStatusSuffix: 'to clipboard.',
      socialAriaLabel: 'Social media',
      socialPrefix: 'Papergoat on',
    },
  },
};

export function isSupportedLocale(value: string | null | undefined): value is Locale {
  return value === 'pl' || value === 'en';
}

/**
 * Resolves initial language with clear precedence:
 * 1. Explicit URL query (?lang=en / ?lang=pl)
 * 2. Saved manual preference in localStorage
 * 3. Browser language (Polish -> 'pl', English or other non-Polish -> 'en')
 * 4. Fallback ('pl') when no browser language info is available
 */
export function resolveInitialLocale(
  search: string,
  storedLocale: string | null | undefined,
  browserLanguages: readonly string[] = []
): Locale {
  const params = new URLSearchParams(search);
  const queryLang = params.get('lang')?.toLowerCase();
  if (isSupportedLocale(queryLang)) {
    return queryLang;
  }

  const normalizedStored = storedLocale?.toLowerCase();
  if (isSupportedLocale(normalizedStored)) {
    return normalizedStored;
  }

  const normalizedBrowser = browserLanguages
    .map((lang) => lang.trim().toLowerCase())
    .filter(Boolean);

  if (normalizedBrowser.length > 0) {
    for (const lang of normalizedBrowser) {
      if (lang === 'pl' || lang.startsWith('pl-')) {
        return 'pl';
      }
      if (lang === 'en' || lang.startsWith('en-')) {
        return 'en';
      }
    }
    return 'en';
  }

  return 'pl';
}
