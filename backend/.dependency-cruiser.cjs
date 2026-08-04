/**
 * Architecture-integrity rules (FSD §5).
 * Run with: npm run arch:check
 */
module.exports = {
  forbidden: [
    {
      name: 'domain-must-stay-pure',
      severity: 'error',
      comment:
        'Domain layer must have zero framework/library dependencies — no NestJS decorators, no Prisma, no Redis, no Stripe.',
      from: { path: '^src/(modules/[^/]+|shared)/domain/' },
      to: {
        path: [
          '^node_modules/@nestjs',
          '^node_modules/@prisma',
          '^node_modules/prisma',
          '^node_modules/ioredis',
          '^node_modules/stripe',
          '^node_modules/express',
          '^node_modules/class-validator',
          '^node_modules/class-transformer',
          '^src/generated/',
        ],
      },
    },
    {
      name: 'application-must-not-touch-infrastructure',
      severity: 'error',
      comment:
        'Application layer depends on ports only; concrete adapters are injected by NestJS DI.',
      from: { path: '^src/modules/[^/]+/application/' },
      to: { path: '^src/(modules/[^/]+/infrastructure|generated)/' },
    },
    {
      name: 'no-cross-module-internals',
      severity: 'error',
      comment:
        'Modules communicate only through application-layer ports and domain events — never by importing another module\'s domain or infrastructure internals.',
      from: { path: '^src/modules/([^/]+)/' },
      to: { path: '^src/modules/(?!$1)([^/]+)/(domain|infrastructure|presentation)/' },
    },
    {
      name: 'no-circular',
      severity: 'error',
      comment: 'Circular dependencies signal a layering violation.',
      from: {},
      to: { circular: true },
    },
    {
      name: 'no-orphans',
      severity: 'warn',
      from: { orphan: true, pathNot: ['\\.d\\.ts$', '(^|/)\\.[^/]+\\.(js|cjs|ts)$'] },
      to: {},
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    exclude: { path: '^(src/generated|dist|coverage|test)/' },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.json' },
    reporterOptions: {
      text: { highlightFocused: true },
    },
  },
};
