export const metadata = { title: "Account" };

// Registered-customer area: profile, addresses, order history and tracking
// (FSD §4.1, §5.2). Order status is surfaced here only — no email/SMS in this build.
export default function AccountPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold tracking-tight">Your account</h1>
      <p className="rounded-md border border-dashed border-gray-300 p-6 text-sm text-gray-600 dark:border-gray-700 dark:text-gray-400">
        Placeholder. Backed by the Auth, User and Order modules: profile and
        addresses, saved Stripe payment methods, order history with timestamped
        status tracking.
      </p>
    </div>
  );
}
