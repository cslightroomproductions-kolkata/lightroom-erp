"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Users,
  CalendarDays,
  IndianRupee,
  Camera,
  Calendar,
  BarChart3,
  Settings,
  FolderTree,
  Package,
  ClipboardList,
  Briefcase,
} from "lucide-react";

const menu = [
  {
    name: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },

  // CRM
  {
    name: "Clients",
    href: "/clients",
    icon: Users,
  },
  {
    name: "Bookings",
    href: "/bookings",
    icon: CalendarDays,
  },

  // Masters
  {
    name: "Service Categories",
    href: "/service-categories",
    icon: FolderTree,
  },
  {
    name: "Packages",
    href: "/packages",
    icon: Package,
  },

  // Finance
  {
    name: "Payments",
    href: "/payments",
    icon: IndianRupee,
  },

  // Team
  {
    name: "Photographers",
    href: "/photographers",
    icon: Camera,
  },

  // Production
  {
    name: "Calendar",
    href: "/calendar",
    icon: Calendar,
  },

  // Reports
  {
    name: "Reports",
    href: "/reports",
    icon: BarChart3,
  },

  // Future Modules
  {
    name: "Tasks",
    href: "/tasks",
    icon: ClipboardList,
  },
  {
    name: "Expenses",
    href: "/expenses",
    icon: Briefcase,
  },

  // Settings
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-64 flex-col bg-slate-900 text-white shadow-xl">

      {/* Logo */}

      <div className="border-b border-slate-700 px-6 py-6">

        <h1 className="text-3xl font-bold tracking-tight">
          LightroomCRM
        </h1>

        <p className="mt-1 text-sm text-slate-400">
          Studio Management ERP
        </p>

      </div>

      {/* Navigation */}

      <nav className="flex-1 overflow-y-auto px-3 py-5">

        {menu.map((item) => {
          const Icon = item.icon;

          const active =
            pathname === item.href ||
            (item.href !== "/" &&
              pathname.startsWith(item.href));

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`mb-2 flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 ${
                active
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon size={20} />

              <span className="font-medium">
                {item.name}
              </span>
            </Link>
          );
        })}

      </nav>

      {/* Footer */}

      <div className="border-t border-slate-700 p-4">

        <div className="flex items-center gap-3 rounded-xl bg-slate-800 p-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold">
            A
          </div>

          <div>

            <p className="font-semibold">
              Administrator
            </p>

            <p className="text-xs text-slate-400">
              Lightroom Productions
            </p>

          </div>

        </div>

      </div>

    </aside>
  );
}