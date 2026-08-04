/** Shared response shapes for the storefront REST API. */

export type ProductSummary = {
  id: string;
  name: string;
  slug: string;
  brand: string | null;
  basePriceCents: number;
  currency: string;
  averageRating: number;
  reviewCount: number;
  imageUrl: string | null;
  inStock: boolean;
};

export type ProductDetail = ProductSummary & {
  description: string;
  attributes: Record<string, unknown>;
  variants: Array<{
    id: string;
    sku: string;
    name: string;
    priceCents: number;
    options: Record<string, string>;
    inStock: boolean;
  }>;
};

export type Paginated<T> = {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
};

export function formatPrice(amountCents: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(
    amountCents / 100,
  );
}
