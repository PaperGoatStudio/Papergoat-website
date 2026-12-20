import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECTS,
  NAV_ITEMS,
  STUDIO_INFO,
  formatProjectMeta,
  getProjectById,
} from './projects';

test('portfolio contains exactly 3 balanced placeholder projects', () => {
  assert.equal(PROJECTS.length, 3);

  const ids = new Set(PROJECTS.map((p) => p.id));
  assert.equal(ids.size, 3, 'Each project must have a unique id');

  for (const project of PROJECTS) {
    assert.ok(project.title.trim().length > 0);
    assert.ok(project.tag.trim().length > 0);
    assert.ok(project.summary.trim().length > 20);
    assert.ok(project.highlights.length >= 2);
  }
});

test('portfolio includes BadgeClash first, followed by Gutch and GetLeaky', () => {
  const titles = PROJECTS.map((p) => p.title);
  assert.deepEqual(titles, ['BadgeClash', 'Gutch', 'GetLeaky']);

  const gutch = getProjectById('gutch');
  assert.ok(gutch);
  assert.equal(formatProjectMeta(gutch), 'Aplikacja webowa (PWA) · Gra karciana');
  assert.equal(gutch.status, 'Dostępna');

  const badgeClash = getProjectById('badgeclash');
  assert.ok(badgeClash);
  assert.equal(formatProjectMeta(badgeClash), 'Aplikacja webowa i mobilna · Quiz motoryzacyjny');
  assert.equal(badgeClash.status, 'Wersja beta');

  const getLeaky = getProjectById('getleaky');
  assert.ok(getLeaky);
  assert.equal(formatProjectMeta(getLeaky), 'Serwis webowy · Cyberbezpieczeństwo');
  assert.equal(getLeaky.status, 'Dostępny online');
  assert.equal(getLeaky.url, 'https://getleaky.com');
});

test('navigation contains exact requested Polish links', () => {
  assert.deepEqual(
    NAV_ITEMS.map((item) => item.label),
    ['O nas', 'Projekty', 'Kontakt']
  );
});

test('formatProjectMeta formats unboxed metadata cleanly', () => {
  const first = PROJECTS[0];
  assert.equal(formatProjectMeta(first), `${first.tag} · ${first.secondaryMeta}`);
});

test('getProjectById finds valid projects and returns undefined for missing ids', () => {
  assert.equal(getProjectById('gutch')?.title, 'Gutch');
  assert.equal(getProjectById('badgeclash')?.title, 'BadgeClash');
  assert.equal(getProjectById('getleaky')?.title, 'GetLeaky');
  assert.equal(getProjectById('non-existent'), undefined);
});

test('studio email matches placeholder contact@papergoat.app', () => {
  assert.equal(STUDIO_INFO.email, 'contact@papergoat.app');
});
