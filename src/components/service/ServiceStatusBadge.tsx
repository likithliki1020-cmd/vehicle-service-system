import { Badge } from "@/components/ui/badge";
import { STATUS_COLORS, STATUS_LABELS } from "@/constants";
import { BookingStatus } from "@/types";
import { cn } from "@/lib/utils";

export function ServiceStatusBadge({ status }: { status: BookingStatus }) {
  return (
    <Badge variant="outline" className={cn("capitalize font-medium", STATUS_COLORS[status])}>
      {STATUS_LABELS[status]}
    </Badge>
  );
}