"use client";

import { PageHeader } from "@/components/shared/PageHeader";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { useMutation } from "convex/react";
import { api } from "../../../../../convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";

export default function NotificationsPage() {
  const markAllRead = useMutation(api.notifications.markAllRead);

  return (
    <div className="max-w-2xl">
      <PageHeader
        title="Notifications"
        description="Stay updated on your service bookings and vehicle status."
        action={
          <Button variant="outline" size="sm" onClick={() => markAllRead()}>
            Mark all read
          </Button>
        }
      />
      <div className="rounded-xl border bg-card p-4">
        <ActivityFeed />
      </div>
    </div>
  );
}