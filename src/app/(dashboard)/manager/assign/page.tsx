"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../../../convex/_generated/api";
import { PageHeader } from "@/components/shared/PageHeader";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { ServiceStatusBadge } from "@/components/service/ServiceStatusBadge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";
import { Users, ClipboardList } from "lucide-react";

type User = {
  _id: string;
  name?: string;
  email?: string;
  role?: string;
  isActive?: boolean;
};

type Booking = {
  _id: string;
  status: any;
  scheduledDate: number;
  timeSlot: string;
  serviceType?: { name: string } | null;
  customer?: { name: string } | null;
  vehicle?: { year: number; make: string; model: string } | null;
};

export default function AssignJobsPage() {
  const bookings = useQuery(api.bookings.allBookings, { status: "pending" });
  const mechanics = useQuery(api.users.listMechanics);
  const allUsers = useQuery(api.users.listAll);
  const assignMechanic = useMutation(api.bookings.assignMechanic);
  const createJob = useMutation(api.serviceJobs.create);
  const updateRole = useMutation(api.users.updateRole);
  const [assignments, setAssignments] = useState<Record<string, string>>({});

  if (!bookings || !mechanics || !allUsers) return <LoadingSpinner />;

  const handleAssign = async (bookingId: string) => {
    const mechanicId = assignments[bookingId];
    if (!mechanicId) { toast.error("Select a mechanic first"); return; }
    try {
      await assignMechanic({ bookingId: bookingId as any, mechanicId: mechanicId as any });
      await createJob({ bookingId: bookingId as any, mechanicId: mechanicId as any });
      toast.success("Job assigned successfully");
    } catch {
      toast.error("Assignment failed");
    }
  };

  const handleRoleChange = async (userId: string, role: string) => {
    try {
      await updateRole({ userId: userId as any, role: role as any });
      toast.success("Role updated");
    } catch {
      toast.error("Failed to update role");
    }
  };

  const roleColors: Record<string, string> = {
    customer: "bg-blue-100 text-blue-800",
    mechanic: "bg-orange-100 text-orange-800",
    manager: "bg-purple-100 text-purple-800",
    admin: "bg-red-100 text-red-800",
  };

  return (
    <div>
      <PageHeader
        title="Operations"
        description="Assign jobs to mechanics and manage user roles."
      />

      <Tabs defaultValue="assign">
        <TabsList className="mb-6">
          <TabsTrigger value="assign">
            <ClipboardList className="h-4 w-4 mr-2" />
            Assign Jobs ({bookings.length})
          </TabsTrigger>
          <TabsTrigger value="users">
            <Users className="h-4 w-4 mr-2" />
            Manage Users ({allUsers.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="assign">
          {bookings.length === 0 ? (
            <div className="rounded-xl border bg-card p-8 text-center text-muted-foreground">
              <ClipboardList className="h-10 w-10 mx-auto mb-3 opacity-40" />
              <p className="font-medium">No pending bookings</p>
              <p className="text-sm mt-1">All bookings have been assigned.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(bookings as Booking[]).map((b) => (
                <Card key={b._id}>
                  <CardContent className="pt-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">{b.serviceType?.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {b.customer?.name}{b.vehicle ? ` — ${b.vehicle.year} ${b.vehicle.make} ${b.vehicle.model}` : ""}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(b.scheduledDate)} · {b.timeSlot}
                        </p>
                      </div>
                      <ServiceStatusBadge status={b.status} />
                    </div>
                    <div className="flex gap-2">
                      <Select
                        value={assignments[b._id] ?? ""}
                        onValueChange={(v) => setAssignments({ ...assignments, [b._id]: v })}
                      >
                        <SelectTrigger className="flex-1">
                          <SelectValue placeholder="Select mechanic" />
                        </SelectTrigger>
                        <SelectContent>
                          {mechanics.map((m) => (
                            <SelectItem key={m._id} value={m._id}>
                              {m.name ?? m.email ?? "Mechanic"}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Button onClick={() => handleAssign(b._id)} size="sm">
                        Assign
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="users">
          <div className="rounded-xl border overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  {["Name", "Email", "Current Role", "Change Role"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 font-medium text-muted-foreground">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(allUsers as User[]).map((user) => (
                  <tr key={user._id} className="border-t hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-medium">{user.name ?? "—"}</td>
                    <td className="px-4 py-3 text-muted-foreground">{user.email ?? "—"}</td>
                    <td className="px-4 py-3">
                      <Badge
                        variant="secondary"
                        className={`capitalize ${roleColors[user.role ?? "customer"] ?? ""}`}
                      >
                        {user.role ?? "customer"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Select
                        value={user.role ?? "customer"}
                        onValueChange={(role) => handleRoleChange(user._id, role)}
                      >
                        <SelectTrigger className="h-8 w-36 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="customer">Customer</SelectItem>
                          <SelectItem value="mechanic">Mechanic</SelectItem>
                          <SelectItem value="manager">Manager</SelectItem>
                        </SelectContent>
                      </Select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}