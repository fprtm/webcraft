/**
 * Plop scaffold generators for WebCraft.
 *
 * Usage:
 *   bun gen:block      → create a new block (folder, types, variants, registry)
 *   bun gen:page       → create a new page route in apps/template-base
 *
 * See PRD BAB 4.6.
 */
export default function (plop) {
  // Helpers ------------------------------------------------------------------
  plop.setHelper('pascalCase', (s) =>
    s
      .split(/[-_\s]+/)
      .filter(Boolean)
      .map((w) => w[0].toUpperCase() + w.slice(1))
      .join('')
  );

  plop.setHelper('kebabCase', (s) =>
    s
      .replace(/([a-z])([A-Z])/g, '$1-$2')
      .replace(/[\s_]+/g, '-')
      .toLowerCase()
  );

  // ─── block ───────────────────────────────────────────────────────────────
  plop.setGenerator('block', {
    description: 'Scaffold a new block in @webcraft/blocks (folder + types + variant)',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: 'Block name (kebab-case, e.g. "pricing-cta"):',
        validate: (v) => /^[a-z][a-z0-9-]*$/.test(v) || 'Use kebab-case lowercase only',
      },
      {
        type: 'input',
        name: 'variant',
        message: 'Initial variant name (kebab-case, e.g. "default"):',
        default: 'default',
      },
    ],
    actions: [
      {
        type: 'add',
        path: 'packages/blocks/src/{{kebabCase name}}/types.ts',
        templateFile: 'plop-templates/block/types.hbs',
      },
      {
        type: 'add',
        path: 'packages/blocks/src/{{kebabCase name}}/{{kebabCase variant}}.tsx',
        templateFile: 'plop-templates/block/variant.hbs',
      },
      {
        type: 'add',
        path: 'packages/blocks/src/{{kebabCase name}}/index.ts',
        templateFile: 'plop-templates/block/index.hbs',
      },
      {
        type: 'append',
        path: 'packages/blocks/src/index.ts',
        pattern: /(export \* from '\.\/quote-builder';)/,
        template: "export * from './{{kebabCase name}}';",
      },
      () => {
        return [
          '',
          '✓ Block scaffolded. Next steps:',
          '  1. Add variant union to packages/types/src/blocks.ts',
          '  2. Add to BlockInstance discriminated union',
          '  3. Register the variant in packages/blocks/src/registry.tsx',
          '  4. Add to packages/blocks/package.json exports',
          '',
        ].join('\n');
      },
    ],
  });

  // ─── page ────────────────────────────────────────────────────────────────
  plop.setGenerator('page', {
    description: 'Scaffold a new page route in apps/template-base',
    prompts: [
      {
        type: 'input',
        name: 'slug',
        message: 'Page slug (kebab-case, e.g. "promo" or "tim-kami"):',
        validate: (v) => /^[a-z][a-z0-9-]*$/.test(v) || 'Use kebab-case lowercase only',
      },
      {
        type: 'input',
        name: 'title',
        message: 'Page <title> (e.g. "Promo Spesial"):',
      },
      {
        type: 'input',
        name: 'description',
        message: 'Meta description:',
      },
    ],
    actions: [
      {
        type: 'add',
        path: 'apps/template-base/app/{{kebabCase slug}}/page.tsx',
        templateFile: 'plop-templates/page/page.hbs',
      },
      () => {
        return [
          '',
          '✓ Page scaffolded. Next steps:',
          "  1. Edit content/data/" + '<slug>.ts' + ' to define block data',
          '  2. Wire the page sequence into site.config.ts pages map',
          '  3. Add the route to sitemap.ts entries',
          '',
        ].join('\n');
      },
    ],
  });
}
