import { Module } from '@nestjs/common';

/**
 * Catalog bounded context — Products, categories, variants, attributes, pricing display.
 *
 * Layers (dependencies point inward only):
 *   domain/         entities, value objects, domain errors — no framework imports
 *   application/    use-cases + ports (interfaces) the outer layers implement
 *   infrastructure/ adapters implementing those ports (Prisma, Redis, Stripe)
 *   presentation/   controllers, DTOs, guards
 */
@Module({
  imports: [],
  controllers: [],
  providers: [],
  exports: [],
})
export class CatalogModule {}
