import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECTS,
  NAV_ITEMS,
  STUDIO_INFO,
  formatProjectMeta,
  getProjectById,
  getProjects,
} from './projects';
import { SITE_COPY, resolveInitialLocale } from './i18n';

test('portfolio contains exactly 3 balanced projects in both Polish and English', () => {
  for (const locale of ['pl', 'en'] as const) {
    const items = getProjects(locale);
    assert.equal(items.length, 3);

    const ids = items.map((p) => p.id);
    assert.deepEqual(ids, ['badgeclash', 'gutch', 'getleaky']);

    for (const project of items) {
      assert.ok(project.title.trim().length > 0);
      assert.ok(project.tag.trim().length > 0);
      assert.ok(project.summary.trim().length > 20);
      assert.ok(project.details.trim().length > 20);
      assert.equal(project.highlights.length, 3);
    }
  }
});

test('portfolio includes BadgeClash first, followed by Gutch and GetLeaky', () => {
  const titles = PROJECTS.map((p) => p.title);
  assert.deepEqual(titles, ['BadgeClash', 'Gutch', 'GetLeaky']);

  const gutchPl = getProjectById('gutch', 'pl');
  assert.ok(gutchPl);
  assert.equal(formatProjectMeta(gutchPl), 'Aplikacja webowa (PWA) · Gra karciana');
  assert.equal(gutchPl.status, 'Dostępna');
  assert.equal(gutchPl.url, 'https://thegutch.ai.studio/');
  assert.equal(gutchPl.urlLabel, 'Zagraj teraz');

  const gutchEn = getProjectById('gutch', 'en');
  assert.ok(gutchEn);
  assert.equal(gutchEn.url, 'https://thegutch.ai.studio/');
  assert.equal(gutchEn.urlLabel, 'Play now');

  const badgeClash = getProjectById('badgeclash', 'en');
  assert.ok(badgeClash);
  assert.equal(formatProjectMeta(badgeClash), 'Web & mobile app · Car trivia game');
  assert.equal(badgeClash.status, 'Beta');

  const getLeaky = getProjectById('getleaky', 'en');
  assert.ok(getLeaky);
  assert.equal(formatProjectMeta(getLeaky), 'Web platform · Cybersecurity');
  assert.equal(getLeaky.status, 'Live online');
  assert.equal(getLeaky.url, 'https://getleaky.com');
});

test('navigation contains exact Polish and English links', () => {
  assert.deepEqual(
    NAV_ITEMS.map((item) => item.label),
    ['O nas', 'Projekty', 'Kontakt']
  );
  assert.deepEqual(
    SITE_COPY.en.nav.items.map((item) => item.label),
    ['About', 'Projects', 'Contact']
  );
});

test('resolveInitialLocale prioritizes query string, saved storage, then browser language', () => {
  assert.equal(resolveInitialLocale('?lang=en', 'pl', ['pl-PL']), 'en');
  assert.equal(resolveInitialLocale('?lang=PL', 'en', ['en-US']), 'pl');
  assert.equal(resolveInitialLocale('?foo=bar', 'en', ['pl-PL']), 'en');
  assert.equal(resolveInitialLocale('', 'pl', ['en-US']), 'pl');
  assert.equal(resolveInitialLocale('', null, ['en-US', 'en']), 'en');
  assert.equal(resolveInitialLocale('', null, ['en-GB', 'pl-PL']), 'en');
  assert.equal(resolveInitialLocale('', null, ['pl-PL', 'en-US']), 'pl');
  assert.equal(resolveInitialLocale('', null, ['de-DE']), 'en');
  assert.equal(resolveInitialLocale('', null, []), 'pl');
  assert.equal(resolveInitialLocale('?lang=de', 'invalid', ['en-US']), 'en');
});

test('getProjectById returns undefined for missing ids', () => {
  assert.equal(getProjectById('non-existent', 'pl'), undefined);
  assert.equal(getProjectById('non-existent', 'en'), undefined);
});

test('studio email matches contact@papergoat.studio', () => {
  assert.equal(STUDIO_INFO.email, 'contact@papergoat.studio');
});
