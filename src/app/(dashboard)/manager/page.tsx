"use client";

import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatsCard } from "@/components/shared/StatsCard";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { ServiceStatusBadge } from "@/components/service/ServiceStatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmptyState } from "@/components/shared/EmptyState";
import { CalendarCheck, Clock, CheckCircle, AlertCircle, Wrench, User, Car } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { formatDate, formatDateTime, formatCurrency } from "@/lib/utils";

export default function ManagerDashboard() {
  const allBookings = useQuery(api.bookings.allBookings, {});
  const allJobs = useQuery(api.serviceJobs.allJobsHistory);

  if (allBookings === undefined || allJobs === undefined) return <LoadingSpinner />;

  const pending = allBookings.filter((b) => b.status === "pending");
  const inProgress = allBookings.filter((b) => b.status === "in_progress");
  const completed = allBookings.filter((b) => b.status === "completed");
  const completedJobs = allJobs.filter((j) => j.status === "completed");

  return (
    <div>
      <PageHeader
        title="Manager Dashboard"
        description="Monitor all service operations and history."
        action={
          <Link href="/manager/assign">
            <Button size="sm">Assign Jobs</Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Total Bookings" value={allBookings.length} icon={CalendarCheck} />
        <StatsCard title="Pending" value={pending.length} icon={AlertCircle} />
        <StatsCard title="In Progress" value={inProgress.length} icon={Clock} />
        <StatsCard title="Completed" value={completed.length} icon={CheckCircle} />
      </div>

      <Tabs defaultValue="pending">
        <TabsList className="mb-6">
          <TabsTrigger value="pending">Pending ({pending.length})</TabsTrigger>
          <TabsTrigger value="inprogress">In Progress ({inProgress.length})</TabsTrigger>
          <TabsTrigger value="history">History ({completedJobs.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="pending">
          {pending.length === 0 ? (
            <EmptyState icon={CalendarCheck} title="No pending bookings" />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pending.map((b) => (
                <Card key={b._id}>
                  <CardContent className="pt-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-semibold">{b.serviceType?.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {b.customer?.name} — {b.vehicle?.make} {b.vehicle?.model}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(b.scheduledDate)} · {b.timeSlot}
                        </p>
                      </div>
                      <ServiceStatusBadge status={b.status} />
                    </div>
                    <Link href="/manager/assign">
                      <Button size="sm" variant="outline">Assign Mechanic</Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="inprogress">
          {inProgress.length === 0 ? (
            <EmptyState icon={Clock} title="No jobs in progress" />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {inProgress.map((b) => (
                <Card key={b._id}>
                  <CardContent className="pt-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">{b.serviceType?.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {b.customer?.name} — {b.vehicle?.make} {b.vehicle?.model}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(b.scheduledDate)} · {b.timeSlot}
                        </p>
                      </div>
                      <ServiceStatusBadge status={b.status} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="history">
          {completedJobs.length === 0 ? (
            <EmptyState icon={CheckCircle} title="No completed jobs yet" description="Completed service jobs will appear here." />
          ) : (
            <div className="space-y-4">
              {completedJobs.map((job) => (
                <Card key={job._id}>
                  <CardContent className="pt-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-semibold">{job.serviceType?.name ?? "Service"}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          {job.customer && (
                            <div className="flex items-center gap-1">
                              <User className="h-3.5 w-3.5" />
                              {job.customer.name}
                            </div>
                          )}
                          {job.vehicle && (
                            <div className="flex items-center gap-1">
                              <Car className="h-3.5 w-3.5" />
                              {job.vehicle.year} {job.vehicle.make} {job.vehicle.model}
                            </div>
                          )}
                          {job.mechanic && (
                            <div className="flex items-center gap-1">
                              <Wrench className="h-3.5 w-3.5" />
                              {job.mechanic.name}
                            </div>
                          )}
                        </div>
                      </div>
                      <ServiceStatusBadge status={job.status as any} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                      {job.diagnosis && (
                        <div className="rounded-lg bg-muted/50 p-3">
                          <p className="text-xs text-muted-foreground mb-1">Diagnosis</p>
                          <p>{job.diagnosis}</p>
                        </div>
                      )}
                      {job.partsReplaced && job.partsReplaced.length > 0 && (
                        <div className="rounded-lg bg-muted/50 p-3">
                          <p className="text-xs text-muted-foreground mb-1">Parts Replaced</p>
                          <p>{job.partsReplaced.join(", ")}</p>
                        </div>
                      )}
                      {job.laborNotes && (
                        <div className="rounded-lg bg-muted/50 p-3">
                          <p className="text-xs text-muted-foreground mb-1">Labor Notes</p>
                          <p>{job.laborNotes}</p>
                        </div>
                      )}
                    </div>

                    {job.completedAt && (
                      <p className="text-xs text-muted-foreground mt-2">
                        Completed: {formatDateTime(job.completedAt)}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}