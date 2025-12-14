"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/student", label: "Student" },
    { href: "/coach", label: "Coach" },
    { href: "/admin", label: "Admin" },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 border-r border-slate-200 bg-white">
      <div className="flex h-full flex-col">
        <nav className="flex-1 px-3 py-4 flex flex-col gap-2">
          {navItems.map((item) => {
            const isActive = item.href === "/" 
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-md px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? "bg-gray-100 text-purple-700 font-semibold"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

