import { Card, CardContent } from "@/components/ui/card";
import { ServiceStatusBadge } from "@/components/service/ServiceStatusBadge";
import { formatDate, formatCurrency } from "@/lib/utils";
import { CalendarDays, Clock, Car, Wrench } from "lucide-react";
import { BookingStatus } from "@/types";

interface BookingCardProps {
  booking: {
    _id: string;
    status: BookingStatus;
    scheduledDate: number;
    timeSlot: string;
    totalCost?: number;
    notes?: string;
    vehicle?: { make: string; model: string; year: number; licensePlate: string } | null;
    serviceType?: { name: string; basePrice: number } | null;
  };
  actions?: React.ReactNode;
}

export function BookingCard({ booking, actions }: BookingCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Wrench className="h-4 w-4 text-muted-foreground" />
              <span className="font-semibold">{booking.serviceType?.name ?? "Service"}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Car className="h-3.5 w-3.5" />
              <span>
                {booking.vehicle
                  ? `${booking.vehicle.year} ${booking.vehicle.make} ${booking.vehicle.model}`
                  : "—"}
              </span>
            </div>
          </div>
          <ServiceStatusBadge status={booking.status} />
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <CalendarDays className="h-4 w-4" />
            {formatDate(booking.scheduledDate)}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {booking.timeSlot}
          </div>
          {booking.totalCost && (
            <span className="ml-auto font-semibold text-foreground">
              {formatCurrency(booking.totalCost)}
            </span>
          )}
        </div>

        {actions && <div className="mt-4 pt-4 border-t">{actions}</div>}
      </CardContent>
    </Card>
  );
}