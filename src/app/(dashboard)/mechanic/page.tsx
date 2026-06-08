"use client";

import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatsCard } from "@/components/shared/StatsCard";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { Card, CardContent } from "@/components/ui/card";
import { ServiceStatusBadge } from "@/components/service/ServiceStatusBadge";
import { Wrench, Clock, CheckCircle, ClipboardList, Car, User } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";

export default function MechanicDashboard() {
  const { user } = useCurrentUser();
  const jobs = useQuery(api.serviceJobs.myJobs);

  if (jobs === undefined) return <LoadingSpinner />;

  const assigned = jobs.filter((j) => j.status === "assigned");
  const inProgress = jobs.filter((j) => j.status === "in_progress");
  const completed = jobs.filter((j) => j.status === "completed");
  const recentJobs = jobs.filter((j) => j.status !== "completed").slice(0, 4);

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${user?.name?.split(" ")[0] ?? "there"} 👋`}
        description="Here's an overview of your assigned service jobs."
        action={
          <Link href="/mechanic/jobs">
            <Button size="sm">View All Jobs</Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatsCard title="Assigned" value={assigned.length} icon={ClipboardList} description="Waiting to start" />
        <StatsCard title="In Progress" value={inProgress.length} icon={Clock} description="Currently working" />
        <StatsCard title="Completed" value={completed.length} icon={CheckCircle} description="Jobs done" />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-lg">Active Jobs</h2>
          <Link href="/mechanic/jobs">
            <Button variant="ghost" size="sm">View all</Button>
          </Link>
        </div>
        {recentJobs.length === 0 ? (
          <div className="rounded-xl border bg-card p-8 text-center text-muted-foreground">
            <Wrench className="h-10 w-10 mx-auto mb-3 opacity-40" />
            <p className="font-medium">No active jobs</p>
            <p className="text-sm mt-1">You have no jobs assigned right now.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentJobs.map((job: any) => (
              <Card key={job._id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold">{job.serviceType?.name ?? "Service Job"}</p>
                      {job.vehicle && (
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Car className="h-3.5 w-3.5" />
                          {job.vehicle.year} {job.vehicle.make} {job.vehicle.model}
                        </div>
                      )}
                      {job.customer && (
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <User className="h-3.5 w-3.5" />
                          {job.customer.name}
                        </div>
                      )}
                      {job.booking && (
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatDate(job.booking.scheduledDate)} · {job.booking.timeSlot}
                        </p>
                      )}
                    </div>
                    <ServiceStatusBadge status={job.status as any} />
                  </div>
                  <Link href="/mechanic/jobs">
                    <Button size="sm" variant="outline" className="mt-2">Update Job</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}