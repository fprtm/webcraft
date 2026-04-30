#!/usr/bin/env bun
/* eslint-disable no-console */
/**
 * Lighthouse Core Web Vitals gate (PRD BAB 8).
 *
 * Usage:
 *   bun lighthouse-check                 # run against http://localhost:3000
 *   LH_URL=https://klinik.id bun lighthouse-check
 *
 * Requires `lighthouse` and Chrome installed locally. Install on demand:
 *   bunx lighthouse --version
 *
 * Gates (pass if all are met):
 *   LCP  < 2000 ms
 *   INP  <  200 ms (uses TBT as a proxy when INP unavailable in lab)
 *   CLS  <  0.1
 *   FCP  < 1500 ms
 *   TTFB <  600 ms
 */

import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

interface AuditValue {
  numericValue?: number;
  displayValue?: string;
}
interface LhReport {
  audits: Record<string, AuditValue>;
}

const url = process.env.LH_URL ?? 'http://localhost:3000';
const dir = mkdtempSync(join(tmpdir(), 'wc-lh-'));
const out = join(dir, 'report.json');

console.log(`▶ Running Lighthouse against ${url}`);
const res = spawnSync(
  'bunx',
  [
    'lighthouse',
    url,
    '--quiet',
    '--chrome-flags=--headless=new --no-sandbox',
    '--output=json',
    `--output-path=${out}`,
    '--only-categories=performance',
  ],
  { stdio: 'inherit', shell: process.platform === 'win32' },
);

if (res.status !== 0) {
  console.error('Lighthouse failed to run.');
  rmSync(dir, { recursive: true, force: true });
  process.exit(1);
}

const report = JSON.parse(readFileSync(out, 'utf8')) as LhReport;
rmSync(dir, { recursive: true, force: true });

const get = (id: string): number => report.audits[id]?.numericValue ?? Number.NaN;

const metrics = {
  LCP: get('largest-contentful-paint'),
  INP: get('interaction-to-next-paint') || get('total-blocking-time'),
  CLS: get('cumulative-layout-shift'),
  FCP: get('first-contentful-paint'),
  TTFB: get('server-response-time'),
};

const gates: Record<keyof typeof metrics, number> = {
  LCP: 2000,
  INP: 200,
  CLS: 0.1,
  FCP: 1500,
  TTFB: 600,
};

let failed = false;
for (const key of Object.keys(metrics) as Array<keyof typeof metrics>) {
  const value = metrics[key];
  const limit = gates[key];
  const ok = Number.isFinite(value) && value < limit;
  console.log(
    `${ok ? '✅' : '❌'} ${key.padEnd(5)} ${value.toFixed(key === 'CLS' ? 3 : 0)} (gate < ${limit})`,
  );
  if (!ok) failed = true;
}

if (failed) {
  console.error('\nLighthouse gate failed.');
  process.exit(1);
}
console.log('\nAll Core Web Vitals gates passed.');
