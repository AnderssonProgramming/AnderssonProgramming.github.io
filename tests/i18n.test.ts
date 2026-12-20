// The Spanish overlay must cover every piece of content, so adding a project or a timeline entry
// in English without its translation fails here rather than showing English on the Spanish site.
// Run: npm run test:unit
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path: string) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const profile = read('../src/content/profile.json');
const caseStudies = read('../src/content/case-studies.json') as Record<string, unknown>[] | { caseStudies: Record<string, unknown>[] };
const es = read('../src/content/content.es.json');

const studies = (Array.isArray(caseStudies) ? caseStudies : caseStudies.caseStudies) as { id: string }[];

test('the Spanish headline has one role per English role', () => {
  assert.equal(es.headline.length, profile.headline.length);
});

test('every timeline entry is translated', () => {
  for (const e of profile.experience as { id: string }[]) {
    const t = es.experience[e.id];
    assert.ok(t, `experience "${e.id}" has no Spanish entry`);
    for (const field of ['title', 'position', 'description']) assert.ok(t[field], `experience "${e.id}" lacks ${field}`);
  }
});

test('every project has a Spanish description', () => {
  for (const p of profile.projects as { id: string }[]) {
    assert.ok(es.projects[p.id]?.description, `project "${p.id}" has no Spanish description`);
  }
});

test('every case study is translated, and no unknown ids linger', () => {
  const ids = studies.map((s) => s.id);
  for (const id of ids) {
    const t = es.caseStudies[id];
    assert.ok(t, `case study "${id}" has no Spanish entry`);
    for (const field of ['summary', 'problem', 'approach', 'decisions', 'outcome']) assert.ok(t[field], `case study "${id}" lacks ${field}`);
  }
  assert.deepEqual(Object.keys(es.caseStudies).filter((id) => !ids.includes(id)), []);
  const projectIds = (profile.projects as { id: string }[]).map((p) => p.id);
  assert.deepEqual(Object.keys(es.projects).filter((id) => !projectIds.includes(id)), []);
});

test('translated lists keep the English length (items merge by position)', () => {
  for (const s of studies as Record<string, unknown>[]) {
    const t = es.caseStudies[s.id as string];
    for (const field of ['approach', 'decisions', 'outcome']) {
      if (Array.isArray(s[field]) && t?.[field]) assert.equal(t[field].length, (s[field] as unknown[]).length, `${s.id}.${field}`);
    }
  }
});
