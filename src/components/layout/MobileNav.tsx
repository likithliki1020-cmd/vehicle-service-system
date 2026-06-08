"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { User } from "@/types";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Car, CalendarCheck, User as UserIcon,
  LayoutDashboard, Wrench, Users, Settings,
  ClipboardList, Menu,
} from "lucide-react";

const navByRole: Record<string, { href: string; label: string; icon: any }[]> = {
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

export function MobileNav({ user }: { user: User }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const navItems = navByRole[user.role] ?? [];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64 p-0">
        <div className="flex h-16 items-center gap-2 border-b px-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Car className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg">AutoServe</span>
        </div>
        <nav className="space-y-1 p-3">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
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
      </SheetContent>
    </Sheet>
  );
}