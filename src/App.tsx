import React, { useState, useEffect } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ProjectArtwork } from './components/ProjectArtwork';
import { ProjectModal } from './components/ProjectModal';
import { Footer } from './components/Footer';
import {
  LOCALE_STORAGE_KEY,
  SITE_COPY,
  resolveInitialLocale,
  type Locale,
} from './data/i18n';
import { formatProjectMeta, getProjectById, getProjects } from './data/projects';

function readStoredLocale(): string | null {
  try {
    return window.localStorage.getItem(LOCALE_STORAGE_KEY);
  } catch {
    return null;
  }
}

function readBrowserLanguages(): readonly string[] {
  if (typeof navigator === 'undefined') return [];
  if (Array.isArray(navigator.languages) && navigator.languages.length > 0) {
    return navigator.languages;
  }
  return navigator.language ? [navigator.language] : [];
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(() =>
    resolveInitialLocale(window.location.search, readStoredLocale(), readBrowserLanguages())
  );
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const handleLocaleChange = (nextLocale: Locale) => {
    setLocale(nextLocale);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  const copy = SITE_COPY[locale];
  const projects = getProjects(locale);
  const selectedProject = selectedProjectId
    ? (getProjectById(selectedProjectId, locale) ?? null)
    : null;

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = copy.meta.title;

    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) {
      descriptionMeta.setAttribute('content', copy.meta.description);
    }
  }, [locale, copy.meta.title, copy.meta.description]);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#0E0E0F] text-[#F4F1EC]">
      <Navbar locale={locale} onLocaleChange={handleLocaleChange} copy={copy.nav} />

      <main className="flex-1">
        {/* Hero */}
        <section
          aria-labelledby="hero-heading"
          className="hero-ambient relative border-b border-[#201E1C]"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-28 sm:py-36 lg:py-44">
            <div className="max-w-3xl mx-auto text-center">
              <h1
                id="hero-heading"
                className="font-display font-semibold tracking-[-0.03em] leading-[1.08] text-balance text-[#F4F1EC]"
                style={{ fontSize: 'clamp(2.35rem, 5.2vw, 4.25rem)' }}
              >
                {copy.hero.headlineStart}{' '}
                <span className="text-[#DE925F]">{copy.hero.headlineAccent}</span>
              </h1>

              <p className="mt-7 text-base sm:text-lg md:text-[1.15rem] leading-[1.68] text-[#B3ACA3] max-w-2xl mx-auto">
                {copy.hero.subtitle}
              </p>

              <div className="mt-11 flex items-center justify-center">
                <a
                  href="#projekty"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#0E0E0F] bg-[#D96838] hover:bg-[#E3794B] rounded-lg transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0E0F]"
                >
                  <span>{copy.hero.cta}</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* About / Philosophy */}
        <section
          id="o-nas"
          aria-labelledby="about-heading"
          className="border-b border-[#201E1C]"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-24 md:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-[#C88C5D]">{copy.about.kicker}</p>
                <h2
                  id="about-heading"
                  className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.15] text-[#F4F1EC] text-balance"
                >
                  {copy.about.heading}
                </h2>
                <p className="mt-6 text-[15.5px] leading-[1.75] text-[#B0A9A0]">
                  {copy.about.body}
                </p>
              </div>

              <div className="lg:col-span-7 divide-y divide-[#23211F] border-t border-b border-[#23211F]">
                {copy.about.pillars.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="py-7 first:pt-6 last:pb-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                  >
                    <span className="sm:col-span-2 text-xs font-medium tracking-wider text-[#C88C5D] tabular-nums">
                      {pillar.index}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="text-lg font-semibold text-[#F4F1EC] tracking-tight">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-[15px] leading-[1.68] text-[#A49D95]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects / Portfolio */}
        <section id="projekty" aria-labelledby="projects-heading">
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-24 md:py-32">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#C88C5D]">{copy.projects.kicker}</p>
              <h2
                id="projects-heading"
                className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F1EC] text-balance"
              >
                {copy.projects.heading}
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-[#A8A29A]">
                {copy.projects.lead}
              </p>
            </div>

            <div
              data-testid="projects-grid"
              className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7"
            >
              {projects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  aria-label={`${copy.projects.cardAriaPrefix} ${project.title}`}
                  className="group cursor-pointer text-left bg-[#151517] hover:bg-[#1B1A1D] border border-[#282624] hover:border-[#C88C5D]/70 rounded-2xl p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96838]"
                >
                  <div>
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-[#0E0E0F] border border-[#262422] group-hover:border-[#C88C5D]/40 overflow-hidden flex items-center justify-center shrink-0 transition-colors duration-200">
                        <ProjectArtwork artwork={project.artwork} className="w-full h-full" />
                      </div>
                      <div className="min-w-0 pt-0.5">
                        <h3 className="text-xl font-semibold text-[#F4F1EC] tracking-tight leading-tight">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 text-xs font-medium text-[#C88C5D] leading-snug">
                          {formatProjectMeta(project)}
                        </p>
                      </div>
                    </div>

                    <p className="mt-6 text-[14.5px] leading-[1.68] text-[#A8A29A]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#242220] flex items-center justify-between gap-4">
                    <span className="text-xs text-[#88827A]">{project.status}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#D9A773] group-hover:text-[#F4F1EC] transition-colors whitespace-nowrap">
                      <span>{copy.projects.detailsAction}</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer copy={copy.contact} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        copy={copy.projects.modal}
      />
    </div>
  );
}
