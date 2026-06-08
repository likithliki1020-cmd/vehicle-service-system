"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../../../convex/_generated/api";
import { PageHeader } from "@/components/shared/PageHeader";
import { JobUpdateForm } from "@/components/service/JobUpdateForm";
import { ServiceStatusBadge } from "@/components/service/ServiceStatusBadge";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Wrench, CalendarDays, Clock } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";

export default function MechanicJobsPage() {
  const jobs = useQuery(api.serviceJobs.myJobs);
  const updateJob = useMutation(api.serviceJobs.updateJob);
  const [selectedJob, setSelectedJob] = useState<any>(null);

  if (!jobs) return <LoadingSpinner />;

  return (
    <div>
      <PageHeader title="My Jobs" description="View and update your assigned service jobs." />

      {jobs.length === 0 ? (
        <EmptyState icon={Wrench} title="No jobs assigned" description="You have no service jobs at the moment." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jobs.map((job) => (
            <Card key={job._id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold">Job #{job._id.slice(-6).toUpperCase()}</p>
                    {job.booking && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {formatDate(job.booking.scheduledDate)}
                        <Clock className="h-3.5 w-3.5 ml-1" />
                        {job.booking.timeSlot}
                      </div>
                    )}
                  </div>
                  <ServiceStatusBadge status={job.status as any} />
                </div>
                {job.status !== "completed" && (
                  <Button size="sm" variant="outline" onClick={() => setSelectedJob(job)}>
                    Update Job
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={!!selectedJob} onOpenChange={() => setSelectedJob(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Service Job</DialogTitle>
          </DialogHeader>
          {selectedJob && (
            <JobUpdateForm
              job={selectedJob}
              onSubmit={async (data) => {
                try {
                  await updateJob({ jobId: selectedJob._id, ...data });
                  toast.success("Job updated");
                  setSelectedJob(null);
                } catch {
                  toast.error("Failed to update");
                }
              }}
              onCancel={() => setSelectedJob(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}