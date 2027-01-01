// 公開する文に出すパズル数。index.json から数え、読めないときはビルドを止める
// (誤った数や 0 を公開しないため)。
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const INDEX_PATH = join(resolve(import.meta.dirname, '..'), 'public/puzzles/index.json');

export function readPuzzleCount(path = INDEX_PATH) {
  const { puzzles } = JSON.parse(readFileSync(path, 'utf-8'));
  if (!Array.isArray(puzzles) || puzzles.length === 0) {
    throw new Error(`No puzzles found in ${path}`);
  }
  return puzzles.length;
}
