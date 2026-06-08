"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { User } from "@/types";
import {
  Car, CalendarCheck, User as UserIcon,
  LayoutDashboard, Wrench, Users, Settings,
  ClipboardList,
} from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
}

const navByRole: Record<string, NavItem[]> = {
  customer: [
    { href: "/customer", label: "Dashboard", icon: LayoutDashboard },
    { href: "/customer/vehicles", label: "My Vehicles", icon: Car },
    { href: "/customer/bookings", label: "Bookings", icon: CalendarCheck },
    { href: "/customer/profile", label: "Profile", icon: UserIcon },
  ],
  mechanic: [
    { href: "/mechanic", label: "Dashboard", icon: LayoutDashboard },
    { href: "/mechanic/jobs", label: "My Jobs", icon: Wrench },
  ],
  manager: [
    { href: "/manager", label: "Dashboard", icon: LayoutDashboard },
    { href: "/manager/assign", label: "Assign Jobs", icon: ClipboardList },
  ],
  admin: [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/users", label: "Users", icon: Users },
    { href: "/admin/settings", label: "Settings", icon: Settings },
  ],
};

export function Sidebar({ user }: { user: User }) {
  const pathname = usePathname();
  const role = user.role ?? "customer";
  const navItems = navByRole[role] ?? navByRole.customer;

  return (
    <aside className="hidden md:flex w-60 flex-shrink-0 flex-col border-r bg-card">
      <div className="flex h-16 items-center gap-2 border-b px-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
          <Car className="h-4 w-4 text-primary-foreground" />
        </div>
        <span className="font-bold text-lg">AutoServe</span>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              pathname === href
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        ))}
      </nav>
      <div className="border-t p-3">
        <div className="flex items-center gap-3 rounded-lg px-3 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-xs font-bold uppercase">
            {(user.name ?? "U").slice(0, 2)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user.name ?? "User"}</p>
            <p className="text-xs text-muted-foreground capitalize">{role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}