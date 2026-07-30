import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

test('page has core metadata and a single main landmark', () => {
  assert.match(html, /<title>NeoHen/);
  assert.match(html, /name="description"/);
  assert.equal((html.match(/<main/g) || []).length, 1);
});

test('current work and future ideas use separate labelled sections', () => {
  assert.match(html, /class="journey-card current/);
  assert.match(html, /Current activities/);
  assert.match(html, /Future plans/);
  assert.match(html, /These are future intentions, not services currently offered/);
});

test('navigation anchors resolve to page ids', () => {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
  const localLinks = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  for (const target of localLinks) assert.ok(ids.has(target), `missing #${target}`);
});

test('signup control has an accessible label and live response', () => {
  assert.match(html, /<label[^>]+for="email"/);
  assert.match(html, /aria-live="polite"/);
});

test('site assets use project-relative URLs for GitHub Pages', () => {
  assert.match(html, /href="\.\/src\/styles\.css"/);
  assert.match(html, /src="\.\/src\/main\.js"/);
  assert.doesNotMatch(html, /(?:href|src)="\/src\//);
});
