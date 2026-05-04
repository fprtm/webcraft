/**
 * Heading hierarchy test — PRD BAB 3.3 H1/H2/H3 enforcement.
 *
 * Rule: every block source file may only contain ONE <h1>. Section heading
 * within a block must be <h2>, sub-headings within a card or item should be
 * <h3>. Hero is the canonical h1 source; non-hero blocks must not use h1.
 *
 * The test scans block source files and parses heading tags from JSX.
 */
import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const blocksDir = resolve(__dirname, '..');

function* walk(dir: string): Generator<string> {
  for (const entry of readdirSync(dir)) {
    if (entry === '__tests__' || entry === 'motion') continue;
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      yield* walk(full);
    } else if (entry.endsWith('.tsx') && !entry.endsWith('.test.tsx')) {
      yield full;
    }
  }
}

interface HeadingScan {
  file: string;
  headings: string[];
}

function scanFile(file: string): HeadingScan {
  const src = readFileSync(file, 'utf8');
  const matches = src.match(/<h[1-6][\s>]/g) ?? [];
  return {
    file: file.replace(blocksDir + '\\', '').replace(blocksDir + '/', ''),
    headings: matches.map((m) => m.slice(1, 3)),
  };
}

describe('block heading hierarchy', () => {
  const scans: HeadingScan[] = [];
  for (const file of walk(blocksDir)) {
    scans.push(scanFile(file));
  }

  it('only hero blocks emit <h1>', () => {
    for (const scan of scans) {
      if (scan.headings.includes('h1')) {
        const isHero = scan.file.includes('hero') || scan.file.includes('hero/');
        expect(isHero, `${scan.file} uses <h1> but is not a hero block`).toBe(true);
      }
    }
  });

  it('hero blocks emit at most one <h1>', () => {
    for (const scan of scans) {
      if (!scan.file.includes('hero')) continue;
      const h1Count = scan.headings.filter((h) => h === 'h1').length;
      expect(h1Count, `${scan.file} has ${h1Count} <h1> tags`).toBeLessThanOrEqual(1);
    }
  });

  it('non-hero section headings use <h2>', () => {
    // Sanity check: any block that emits any heading should use h2 as its
    // primary section heading. (Cards/items inside can use h3.)
    for (const scan of scans) {
      if (scan.file.includes('hero')) continue;
      if (scan.headings.length === 0) continue;
      // h4/h5/h6 not allowed in our blocks — keeps hierarchy shallow.
      expect(
        scan.headings.every((h) => h === 'h2' || h === 'h3'),
        `${scan.file} uses unexpected heading level: ${scan.headings.join(', ')}`,
      ).toBe(true);
    }
  });
});
