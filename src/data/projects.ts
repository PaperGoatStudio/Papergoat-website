import { SITE_COPY, type Locale, type PhilosophyPillar } from './i18n';

export type ProjectArtworkId = 'gutch' | 'badgeclash' | 'getleaky';

export interface Project {
  id: string;
  title: string;
  tag: string;
  secondaryMeta: string;
  summary: string;
  details: string;
  highlights: readonly string[];
  status: string;
  url?: string;
  urlLabel?: string;
  artwork: ProjectArtworkId;
}

export type { PhilosophyPillar };

export const STUDIO_INFO = {
  name: 'Papergoat',
  email: 'contact@papergoat.studio',
  year: 2026,
} as const;

export const NAV_ITEMS = SITE_COPY.pl.nav.items;
export const PHILOSOPHY_PILLARS = SITE_COPY.pl.about.pillars;

export const PROJECTS_BY_LOCALE: Record<Locale, readonly Project[]> = {
  pl: [
    {
      id: 'badgeclash',
      title: 'BadgeClash',
      tag: 'Aplikacja webowa i mobilna',
      secondaryMeta: 'Quiz motoryzacyjny',
      summary:
        'Dynamiczna gra motoryzacyjna, w której rozpoznajesz prawdziwe samochody pozbawione znaczków. Rywalizuj w 30-sekundowych pojedynkach 1v1, przechodź 100 etapów kariery i ścigaj się swoim tuningowanym autem na torach.',
      details:
        'Połączenie szybkiego quizu motoryzacyjnego z lekką grą wyścigową. Rozpoznawanie ponad 1280 realnych modeli aut bez emblematów napędza postęp w karierze, ligach rankingowych Elo oraz garażu — z ulepszeniami auta i wyścigami z bossami na torze.',
      highlights: [
        'Baza ponad 1280 prawdziwych samochodów z automatycznie ukrytymi znaczkami',
        'Pojedynki rankingowe 1v1 na żywo (Speed Blitz), ligi Elo i gra ze znajomymi',
        '100-etapowa kariera, własny garaż z tuningiem i wyścigi na torach z oprawą arcade',
      ],
      status: 'Wersja beta',
      artwork: 'badgeclash',
    },
    {
      id: 'gutch',
      title: 'Gutch',
      tag: 'Aplikacja webowa (PWA)',
      secondaryMeta: 'Gra karciana',
      summary:
        'Dynamiczna gra karciana online oparta na pamięci i refleksie. Zapamiętaj swój układ 2×2, zbijaj pasujące karty poza turą i wywołaj Gutch w odpowiednim momencie.',
      details:
        'Wieloosobowa gra karciana w czasie rzeczywistym dla 3–6 graczy, stworzona pod szybkie rozgrywki ze znajomymi na telefonie. Łączy pamięć przestrzenną z akcją poza turą, mocami kart funkcyjnych i taktycznym zerowaniem punktów — dostępna od ręki w przeglądarce i jako PWA.',
      highlights: [
        'Stały układ 4 zakrytych kart (2×2) oraz błyskawiczna mechanika refleksu na własne i cudze karty',
        'Pokoje publiczne i prywatne na kod zaproszenia z wbudowanym czatem oraz automatyczną tabelą wyników',
        'Działanie jako aplikacja PWA na iOS i Androidzie bez pobierania ze sklepu, zsynchronizowana na żywo',
      ],
      status: 'Dostępna',
      url: 'https://thegutch.ai.studio/',
      urlLabel: 'Zagraj teraz',
      artwork: 'gutch',
    },
    {
      id: 'getleaky',
      title: 'GetLeaky',
      tag: 'Serwis webowy',
      secondaryMeta: 'Cyberbezpieczeństwo',
      summary:
        'Niezależny monitor wycieków danych i incydentów bezpieczeństwa. Weryfikowane raporty z kartą incydentu, statusem reakcji firm oraz konkretnymi krokami ochrony dla użytkowników.',
      details:
        'Wielojęzyczny portal redakcyjny śledzący globalne wycieki danych, ataki ransomware i luki bezpieczeństwa. Łączy szybki monitoring źródeł pierwotnych z ludzką weryfikacją każdego materiału — bez clickbaitu, sensacji i zbędnego szumu.',
      highlights: [
        'Radar statusów incydentów z podziałem na zdarzenia w toku i opanowane',
        'Ustrukturyzowane karty incydentów z listą konkretnych działań dla poszkodowanych',
        'Przejrzysty proces redakcyjny wspierany przez AI pod pełnym nadzorem człowieka',
      ],
      status: 'Dostępny online',
      url: 'https://getleaky.com',
      artwork: 'getleaky',
    },
  ],
  en: [
    {
      id: 'badgeclash',
      title: 'BadgeClash',
      tag: 'Web & mobile app',
      secondaryMeta: 'Car trivia game',
      summary:
        'A fast-paced automotive game where you identify real cars with their badges removed. Compete in 30-second 1v1 duels, clear 100 career stages, and race your tuned car on tracks.',
      details:
        'A blend of rapid-fire automotive trivia and lightweight arcade racing. Identifying over 1,280 real debadged car models powers your progress through career mode, Elo-ranked leagues, and your garage — complete with upgrades and boss races on the track.',
      highlights: [
        'Database of over 1,280 real vehicles with automatically hidden emblems',
        'Live 1v1 ranked duels (Speed Blitz), Elo leagues, and private matches with friends',
        '100-stage career, custom tuning garage, and arcade-style track racing',
      ],
      status: 'Beta',
      artwork: 'badgeclash',
    },
    {
      id: 'gutch',
      title: 'Gutch',
      tag: 'Web app (PWA)',
      secondaryMeta: 'Card game',
      summary:
        'A fast-paced online card game built on memory and reflexes. Memorize your 2×2 grid, match cards out of turn, and call Gutch at the right moment.',
      details:
        'A real-time multiplayer card game for 3–6 players built for quick mobile sessions with friends. It combines spatial memory with out-of-turn action, special card powers, and tactical score resets — playable right in the browser and as a PWA.',
      highlights: [
        'Fixed 4-card face-down grid (2×2) with instant reflex plays on your own and opponents’ cards',
        'Public and invite-code private rooms with built-in chat and automatic scoreboards',
        'Installable PWA on iOS and Android with live sync and no app store download required',
      ],
      status: 'Available',
      url: 'https://thegutch.ai.studio/',
      urlLabel: 'Play now',
      artwork: 'gutch',
    },
    {
      id: 'getleaky',
      title: 'GetLeaky',
      tag: 'Web platform',
      secondaryMeta: 'Cybersecurity',
      summary:
        'An independent monitor of data breaches and security incidents. Verified reports featuring incident cards, company response tracking, and actionable protection steps for users.',
      details:
        'A multilingual editorial portal tracking global data breaches, ransomware attacks, and security vulnerabilities. It pairs rapid monitoring of primary sources with human verification of every report — without clickbait, sensationalism, or noise.',
      highlights: [
        'Incident status radar separating ongoing events from contained breaches',
        'Structured incident cards with clear protection checklists for affected users',
        'Transparent editorial workflow assisted by AI under full human oversight',
      ],
      status: 'Live online',
      url: 'https://getleaky.com',
      artwork: 'getleaky',
    },
  ],
};

export const PROJECTS: readonly Project[] = PROJECTS_BY_LOCALE.pl;

export function getProjects(locale: Locale): readonly Project[] {
  return PROJECTS_BY_LOCALE[locale];
}

export function formatProjectMeta(project: Pick<Project, 'tag' | 'secondaryMeta'>): string {
  return `${project.tag} · ${project.secondaryMeta}`;
}

export function getProjectById(id: string, locale: Locale = 'pl'): Project | undefined {
  return PROJECTS_BY_LOCALE[locale].find((project) => project.id === id);
}
