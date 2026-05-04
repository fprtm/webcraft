#!/usr/bin/env bun
/**
 * `bun deploy-client` — guided deploy walkthrough for a finished client
 * site.  Calls Vercel CLI (must be installed + logged in) and prints
 * follow-up checklist.
 *
 * Steps:
 *   1. Verify build & types pass locally.
 *   2. `vercel link` (idempotent) + `vercel --prod` from apps/template-base.
 *   3. Print post-deploy checklist (domain, GSC, GBP, env vars).
 *
 * Usage:
 *   bun deploy-client                    # interactive
 *   bun deploy-client --skip-build       # trust dev's local checks
 */
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const args = process.argv.slice(2);
const skipBuild = args.includes('--skip-build');
const appDir = resolve(process.cwd(), 'apps/template-base');

const rl = createInterface({ input: stdin, output: stdout });

async function confirm(q: string): Promise<boolean> {
  const a = (await rl.question(`${q} (y/N): `)).trim().toLowerCase();
  return a === 'y' || a === 'yes';
}

function run(cmd: string, cwd: string = process.cwd()): boolean {
  console.log(`\n→ ${cmd}\n`);
  const result = spawnSync(cmd, { cwd, stdio: 'inherit', shell: true });
  return result.status === 0;
}

async function main() {
  if (!existsSync(appDir)) {
    console.error('✖ apps/template-base not found. Run from monorepo root.');
    process.exit(1);
  }

  console.log('\n=== WebCraft Client Deploy ===\n');

  if (!skipBuild) {
    if (!run('bun run check-types')) {
      console.error('\n✖ TypeScript errors detected. Fix before deploying.');
      process.exit(1);
    }
    if (!run('bun run lint')) {
      console.error('\n✖ Lint errors detected. Fix before deploying.');
      process.exit(1);
    }
    console.log('\n✓ Local checks passed.\n');
  }

  const proceed = await confirm('Continue with Vercel deploy?');
  if (!proceed) {
    console.log('\nAborted.');
    rl.close();
    process.exit(0);
  }

  if (!run('vercel link', appDir)) {
    console.error(
      '\n✖ Vercel link failed. Make sure Vercel CLI is installed (npm i -g vercel) and you are logged in (vercel login).',
    );
    rl.close();
    process.exit(1);
  }

  if (!run('vercel --prod', appDir)) {
    console.error('\n✖ Production deploy failed.');
    rl.close();
    process.exit(1);
  }

  console.log('\n=== Post-Deploy Checklist ===\n');
  console.log(`  [ ] Domain: vercel domains add <domain> & point DNS A/CNAME`);
  console.log(`  [ ] Env vars: vercel env add (FONNTE_TOKEN, GMAIL_*, etc.)`);
  console.log(`  [ ] Submit sitemap to Google Search Console: <domain>/sitemap.xml`);
  console.log(`  [ ] Setup Google Business Profile — see docs/google-business-profile-setup.md`);
  console.log(`  [ ] Lighthouse check: bun lighthouse-check https://<domain>`);
  console.log(`  [ ] Notify client + send go-live report\n`);

  rl.close();
}

await main();
