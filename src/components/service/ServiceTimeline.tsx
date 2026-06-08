import { formatDateTime } from "@/lib/utils";
import { CheckCircle, Clock, CalendarCheck, Wrench, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { BookingStatus } from "@/types";

interface TimelineStep {
  status: BookingStatus;
  label: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

const TIMELINE_STEPS: TimelineStep[] = [
  {
    status: "pending",
    label: "Booking Received",
    description: "Your service request has been submitted.",
    icon: CalendarCheck,
    color: "text-yellow-600 bg-yellow-100",
  },
  {
    status: "confirmed",
    label: "Confirmed & Assigned",
    description: "A mechanic has been assigned to your vehicle.",
    icon: Clock,
    color: "text-blue-600 bg-blue-100",
  },
  {
    status: "in_progress",
    label: "Service In Progress",
    description: "Your vehicle is currently being serviced.",
    icon: Wrench,
    color: "text-orange-600 bg-orange-100",
  },
  {
    status: "completed",
    label: "Service Completed",
    description: "Your vehicle is ready for pickup.",
    icon: CheckCircle,
    color: "text-green-600 bg-green-100",
  },
];

const STATUS_ORDER: BookingStatus[] = [
  "pending",
  "confirmed",
  "in_progress",
  "completed",
];

interface ServiceTimelineProps {
  currentStatus: BookingStatus;
  createdAt?: number;
  updatedAt?: number;
}

export function ServiceTimeline({ currentStatus, createdAt, updatedAt }: ServiceTimelineProps) {
  if (currentStatus === "cancelled") {
    return (
      <div className="flex items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4">
        <XCircle className="h-6 w-6 text-destructive flex-shrink-0" />
        <div>
          <p className="font-medium text-destructive">Booking Cancelled</p>
          {updatedAt && (
            <p className="text-xs text-muted-foreground mt-0.5">{formatDateTime(updatedAt)}</p>
          )}
        </div>
      </div>
    );
  }

  const currentIndex = STATUS_ORDER.indexOf(currentStatus);

  return (
    <div className="space-y-0">
      {TIMELINE_STEPS.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isPending = index > currentIndex;
        const Icon = step.icon;
        const isLast = index === TIMELINE_STEPS.length - 1;

        return (
          <div key={step.status} className="flex gap-3">
            {/* Icon + connector line */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border-2 transition-all",
                  isCompleted
                    ? "border-green-500 bg-green-500 text-white"
                    : isCurrent
                    ? `border-current ${step.color}`
                    : "border-muted bg-muted text-muted-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              {!isLast && (
                <div
                  className={cn(
                    "w-0.5 flex-1 my-1 min-h-[24px]",
                    isCompleted ? "bg-green-500" : "bg-border"
                  )}
                />
              )}
            </div>

            {/* Content */}
            <div className={cn("pb-6", isLast && "pb-0")}>
              <p
                className={cn(
                  "font-medium text-sm",
                  isPending ? "text-muted-foreground" : "text-foreground"
                )}
              >
                {step.label}
              </p>
              <p className={cn("text-xs mt-0.5", isPending ? "text-muted-foreground/60" : "text-muted-foreground")}>
                {isCurrent && updatedAt
                  ? formatDateTime(updatedAt)
                  : isCompleted
                  ? "Done"
                  : step.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}