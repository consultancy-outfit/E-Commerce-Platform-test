export const metadata = { title: "Admin" };

// Staff-only area, gated by RBAC on the backend (FSD §4.8).
export default function AdminPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold tracking-tight">Admin</h1>
      <p className="rounded-md border border-dashed border-gray-300 p-6 text-sm text-gray-600 dark:border-gray-700 dark:text-gray-400">
        Placeholder. Backed by the Admin/Reporting module: sales dashboard,
        catalog CRUD and CSV import/export, order management with Stripe refunds,
        user and promotion management, and the audit log.
      </p>
    </div>
  );
}
