"use client";

import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useMutation } from "convex/react";
import { timeAgo } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { Bell, CalendarCheck, Wrench, AlertCircle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";

const TYPE_CONFIG = {
  booking: { icon: CalendarCheck, color: "text-blue-600 bg-blue-100" },
  service_update: { icon: Wrench, color: "text-orange-600 bg-orange-100" },
  reminder: { icon: AlertCircle, color: "text-yellow-600 bg-yellow-100" },
  system: { icon: Info, color: "text-gray-600 bg-gray-100" },
};

export function ActivityFeed() {
  const notifications = useQuery(api.notifications.myNotifications);
  const markRead = useMutation(api.notifications.markRead);
  const markAllRead = useMutation(api.notifications.markAllRead);

  if (!notifications) return <LoadingSpinner className="py-4" />;

  if (notifications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted mb-3">
          <Bell className="h-6 w-6 text-muted-foreground" />
        </div>
        <p className="font-medium text-sm">No notifications yet</p>
        <p className="text-xs text-muted-foreground mt-1">
          Service updates will appear here.
        </p>
      </div>
    );
  }

  const hasUnread = notifications.some((n) => !n.isRead);

  return (
    <div>
      {hasUnread && (
        <div className="flex justify-end mb-3">
          <Button
            variant="ghost"
            size="sm"
            className="text-xs h-7"
            onClick={() => markAllRead()}
          >
            Mark all as read
          </Button>
        </div>
      )}
      <div className="space-y-2">
        {notifications.map((n) => {
          const config = TYPE_CONFIG[n.type] ?? TYPE_CONFIG.system;
          const Icon = config.icon;
          return (
            <div
              key={n._id}
              onClick={() => !n.isRead && markRead({ notificationId: n._id })}
              className={cn(
                "flex items-start gap-3 rounded-lg p-3 cursor-pointer transition-colors",
                !n.isRead
                  ? "bg-primary/5 hover:bg-primary/10 border border-primary/10"
                  : "hover:bg-muted/50"
              )}
            >
              <div
                className={cn(
                  "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full",
                  config.color
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className={cn("text-sm font-medium", !n.isRead && "font-semibold")}>
                  {n.title}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                  {n.message}
                </p>
                <p className="text-xs text-muted-foreground/60 mt-1">
                  {timeAgo(n.createdAt)}
                </p>
              </div>
              {!n.isRead && (
                <div className="h-2 w-2 flex-shrink-0 rounded-full bg-primary mt-1.5" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}