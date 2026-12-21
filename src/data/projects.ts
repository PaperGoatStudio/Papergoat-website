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
  artwork: ProjectArtworkId;
}

export interface PhilosophyPillar {
  index: string;
  title: string;
  description: string;
}

export const STUDIO_INFO = {
  name: 'Papergoat',
  email: 'contact@papergoat.studio',
  year: 2026,
} as const;

export const NAV_ITEMS = [
  { label: 'O nas', href: '#o-nas' },
  { label: 'Projekty', href: '#projekty' },
  { label: 'Kontakt', href: '#kontakt' },
] as const;

export const PHILOSOPHY_PILLARS: readonly PhilosophyPillar[] = [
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
];

export const PROJECTS: readonly Project[] = [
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
];

export function formatProjectMeta(project: Pick<Project, 'tag' | 'secondaryMeta'>): string {
  return `${project.tag} · ${project.secondaryMeta}`;
}

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((project) => project.id === id);
}
