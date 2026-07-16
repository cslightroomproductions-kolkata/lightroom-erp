import { ReactNode } from "react";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 text-white">
        <div className="border-b border-slate-800 p-6">
          <h1 className="text-2xl font-bold">
            Lightroom ERP
          </h1>

          <p className="text-sm text-slate-400">
            Administration
          </p>
        </div>

        <nav className="p-4 space-y-2">
          <a href="/" className="block rounded-lg p-3 hover:bg-slate-800">
            Dashboard
          </a>

          <a href="/clients" className="block rounded-lg p-3 hover:bg-slate-800">
            Clients
          </a>

          <a href="/bookings" className="block rounded-lg p-3 hover:bg-slate-800">
            Bookings
          </a>

          <a href="/employees" className="block rounded-lg p-3 hover:bg-slate-800">
            Employees
          </a>

          <a href="/payments" className="block rounded-lg p-3 hover:bg-slate-800">
            Payments
          </a>

          <a href="/reports" className="block rounded-lg p-3 hover:bg-slate-800">
            Reports
          </a>

          <a href="/settings" className="block rounded-lg p-3 hover:bg-slate-800">
            Settings
          </a>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}