"use client";

import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatsCard } from "@/components/shared/StatsCard";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { Users, Car, Wrench, Shield } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdminDashboard() {
  const users = useQuery(api.users.listAll);

  if (users === undefined) return <LoadingSpinner />;

  const customers = users.filter((u) => u.role === "customer");
  const mechanics = users.filter((u) => u.role === "mechanic");
  const managers = users.filter((u) => u.role === "manager");

  return (
    <div>
      <PageHeader
        title="Admin Dashboard"
        description="System overview and user management."
        action={
          <Link href="/dashboard/admin/users">
            <Button size="sm">Manage Users</Button>
          </Link>
        }
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Total Users" value={users.length} icon={Users} />
        <StatsCard title="Customers" value={customers.length} icon={Shield} />
        <StatsCard title="Mechanics" value={mechanics.length} icon={Wrench} />
        <StatsCard title="Managers" value={managers.length} icon={Car} />
      </div>
    </div>
  );
}