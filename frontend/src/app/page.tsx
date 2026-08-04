import Link from "next/link";
import { getHealth, type HealthResponse } from "@/lib/api";

async function loadHealth(): Promise<HealthResponse | null> {
  try {
    return await getHealth();
  } catch {
    // Backend not running yet — the storefront still renders.
    return null;
  }
}

const modules = [
  { name: "Auth", scope: "Registration, login, JWT + RBAC" },
  { name: "User", scope: "Profiles, addresses, payment methods" },
  { name: "Catalog", scope: "Products, categories, variants, search" },
  { name: "Inventory", scope: "Stock, soft reservations, low-stock alerts" },
  { name: "Cart", scope: "Guest cart (Redis) + persisted cart (Postgres)" },
  { name: "Pricing", scope: "Discounts, coupons, campaigns" },
  { name: "Order", scope: "Order state machine and history" },
  { name: "Payment", scope: "Stripe PaymentIntents, webhooks, refunds" },
  { name: "Review", scope: "Ratings and moderation queue" },
  { name: "Admin", scope: "Dashboards, reports, audit log" },
  { name: "Vendor", scope: "Multi-vendor onboarding (optional)" },
];

export default async function Home() {
  const health = await loadHealth();

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight">
          E-Commerce Platform
        </h1>
        <p className="max-w-2xl text-gray-600 dark:text-gray-400">
          Next.js storefront talking to a NestJS Clean Architecture monolith over
          a single REST surface. This scaffold wires up the stack; feature
          modules are implemented next.
        </p>
        <div className="flex gap-3">
          <Link
            href="/products"
            className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-white"
          >
            Browse products
          </Link>
        </div>
      </section>

      <section
        aria-labelledby="backend-status"
        className="rounded-lg border border-gray-200 p-5 dark:border-gray-800"
      >
        <h2 id="backend-status" className="text-lg font-medium">
          Backend status
        </h2>
        {health ? (
          <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-gray-500 dark:text-gray-400">API</dt>
              <dd className="font-mono">{health.status}</dd>
            </div>
            <div>
              <dt className="text-gray-500 dark:text-gray-400">PostgreSQL</dt>
              <dd className="font-mono">{health.dependencies.postgres}</dd>
            </div>
            <div>
              <dt className="text-gray-500 dark:text-gray-400">Redis</dt>
              <dd className="font-mono">{health.dependencies.redis}</dd>
            </div>
          </dl>
        ) : (
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
            API unreachable. Start the infrastructure with{" "}
            <code className="font-mono">docker compose up -d</code>, then run{" "}
            <code className="font-mono">npm run start:dev</code> in{" "}
            <code className="font-mono">backend/</code>.
          </p>
        )}
      </section>

      <section aria-labelledby="modules" className="flex flex-col gap-3">
        <h2 id="modules" className="text-lg font-medium">
          Bounded contexts
        </h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {modules.map((module) => (
            <li
              key={module.name}
              className="rounded-md border border-gray-200 px-4 py-3 text-sm dark:border-gray-800"
            >
              <span className="font-medium">{module.name}</span>
              <span className="block text-gray-500 dark:text-gray-400">
                {module.scope}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
