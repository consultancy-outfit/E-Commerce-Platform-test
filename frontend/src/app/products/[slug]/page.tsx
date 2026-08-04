import { apiFetch } from "@/lib/api";
import { formatPrice, type ProductDetail } from "@/lib/types";

// PDP is server-rendered with ISR for SEO; the Catalog module invalidates on
// product-update domain events (FSD §2.5, §4.2).
export const revalidate = 60;

async function loadProduct(slug: string): Promise<ProductDetail | null> {
  try {
    return await apiFetch<ProductDetail>(
      `/catalog/products/${encodeURIComponent(slug)}`,
      { revalidate },
    );
  } catch {
    return null;
  }
}

export default async function ProductDetailPage(
  props: PageProps<"/products/[slug]">,
) {
  const { slug } = await props.params;
  const product = await loadProduct(slug);

  if (!product) {
    return (
      <div className="flex flex-col gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">{slug}</h1>
        <p className="rounded-md border border-dashed border-gray-300 p-6 text-sm text-gray-600 dark:border-gray-700 dark:text-gray-400">
          The Catalog module is not implemented yet. Once{" "}
          <code className="font-mono">
            GET /api/catalog/products/:slug
          </code>{" "}
          exists, this page renders full details, variant selection, per-variant
          stock and reviews.
        </p>
      </div>
    );
  }

  return (
    <article className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold tracking-tight">{product.name}</h1>
      <p className="text-lg">
        {formatPrice(product.basePriceCents, product.currency)}
      </p>
      <p className="max-w-2xl text-gray-600 dark:text-gray-400">
        {product.description}
      </p>
    </article>
  );
}
