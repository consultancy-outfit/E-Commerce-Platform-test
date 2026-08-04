import Link from "next/link";
import { apiFetch } from "@/lib/api";
import { formatPrice, type Paginated, type ProductSummary } from "@/lib/types";

export const metadata = { title: "Shop" };

// PLP is server-rendered with ISR for SEO (FSD §4.2, §2.5).
export const revalidate = 60;

async function loadProducts(): Promise<Paginated<ProductSummary> | null> {
  try {
    return await apiFetch<Paginated<ProductSummary>>("/catalog/products", {
      revalidate,
    });
  } catch {
    return null;
  }
}

export default async function ProductListPage() {
  const products = await loadProducts();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">Products</h1>

      {!products ? (
        <p className="rounded-md border border-dashed border-gray-300 p-6 text-sm text-gray-600 dark:border-gray-700 dark:text-gray-400">
          The Catalog module is not implemented yet. Once{" "}
          <code className="font-mono">GET /api/catalog/products</code> exists,
          this page renders the paginated, filterable listing.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.items.map((product) => (
            <li
              key={product.id}
              className="rounded-lg border border-gray-200 p-4 dark:border-gray-800"
            >
              <Link href={`/products/${product.slug}`} className="font-medium">
                {product.name}
              </Link>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {formatPrice(product.basePriceCents, product.currency)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
