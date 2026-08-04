export const metadata = { title: "Checkout" };

// Multi-step flow: shipping address → shipping method → payment → review →
// confirmation (FSD §4.1). Card entry uses Stripe Elements via `@/lib/stripe`,
// so raw card data never reaches either server.
export default function CheckoutPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold tracking-tight">Checkout</h1>
      <ol className="flex flex-wrap gap-2 text-sm text-gray-500 dark:text-gray-400">
        {["Address", "Shipping", "Payment", "Review", "Confirmation"].map(
          (step, index) => (
            <li
              key={step}
              className="rounded-full border border-gray-200 px-3 py-1 dark:border-gray-800"
            >
              {index + 1}. {step}
            </li>
          ),
        )}
      </ol>
      <p className="rounded-md border border-dashed border-gray-300 p-6 text-sm text-gray-600 dark:border-gray-700 dark:text-gray-400">
        Placeholder. The Payment module creates a Stripe PaymentIntent and
        returns its <code className="font-mono">client_secret</code>; this page
        mounts Stripe Elements against it and the backend confirms the order from
        the <code className="font-mono">payment_intent.succeeded</code> webhook.
      </p>
    </div>
  );
}
