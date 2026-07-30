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
  assert.match(html, /<section class="now" id="now">/);
  assert.match(html, /<section class="future" id="future">/);
  assert.match(html, /Ideas for the future,[\s\S]*not promises/);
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
