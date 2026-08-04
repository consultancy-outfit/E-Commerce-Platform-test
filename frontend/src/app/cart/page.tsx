export const metadata = { title: "Cart" };

// Cart is client-rendered and interactive (FSD §2.1): guest carts live in Redis
// keyed by session, registered carts in Postgres, merged on login.
export default function CartPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold tracking-tight">Your cart</h1>
      <p className="rounded-md border border-dashed border-gray-300 p-6 text-sm text-gray-600 dark:border-gray-700 dark:text-gray-400">
        Placeholder. Backed by the Cart module:{" "}
        <code className="font-mono">/api/cart</code> for line items, quantity
        updates, recalculated totals and stock warnings.
      </p>
    </div>
  );
}
