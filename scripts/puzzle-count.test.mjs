// 公開する文のパズル数が index.json とずれないことを確かめる。
import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { readPuzzleCount } from './puzzle-count.mjs';
import { buildTopSeo } from './seo-helpers.mjs';

const root = new URL('../', import.meta.url);
const count = JSON.parse(readFileSync(new URL('public/puzzles/index.json', root), 'utf-8')).puzzles
  .length;

describe('puzzle count in published text', () => {
  test('top page SEO uses the count from the puzzle index', () => {
    expect(readPuzzleCount()).toBe(count);
    const seo = buildTopSeo(count);
    for (const text of [seo.title, seo.description, seo.ogDescription, seo.jsonLd?.description]) {
      expect(text).toContain(`${count} パズル`);
    }
  });

  test('index.html has no hard-coded count', () => {
    const html = readFileSync(new URL('index.html', root), 'utf-8');
    expect(html).toContain('%PUZZLE_COUNT% パズル');
    expect(html).not.toMatch(/\d+ パズル/);
  });
});
