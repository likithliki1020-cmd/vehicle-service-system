"use client";

import { useState } from "react";
import { useBookings } from "@/hooks/useBookings";
import { PageHeader } from "@/components/shared/PageHeader";
import { BookingCard } from "@/components/bookings/BookingCard";
import { BookingForm } from "@/components/bookings/BookingForm";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CalendarCheck, Plus } from "lucide-react";
import { toast } from "sonner";
import { BookingStatus } from "@/types";
import { ServiceTimeline } from "@/components/service/ServiceTimeline";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate, formatCurrency } from "@/lib/utils";

export default function BookingsPage() {
  const { bookings, isLoading, createBooking, cancelBooking } = useBookings();
  const [open, setOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<any>(null);

  const handleCancel = async (bookingId: string) => {
    if (!confirm("Cancel this booking?")) return;
    try {
      await cancelBooking({ bookingId: bookingId as any });
      toast.success("Booking cancelled");
    } catch {
      toast.error("Failed to cancel");
    }
  };

  if (isLoading) return <LoadingSpinner />;

  const active = bookings.filter((b) =>
    ["pending", "confirmed", "in_progress"].includes(b.status)
  );
  const completed = bookings.filter((b) => b.status === "completed");
  const cancelled = bookings.filter((b) => b.status === "cancelled");

  const renderBookings = (list: typeof bookings) =>
    list.length === 0 ? (
      <EmptyState icon={CalendarCheck} title="No bookings here" />
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {list.map((booking) => (
          <BookingCard
            key={booking._id}
            booking={booking}
            actions={
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedBooking(booking)}
                >
                  View Details
                </Button>
                {["pending", "confirmed"].includes(booking.status) && (
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleCancel(booking._id)}
                  >
                    Cancel
                  </Button>
                )}
              </div>
            }
          />
        ))}
      </div>
    );

  return (
    <div>
      <PageHeader
        title="My Bookings"
        description="View and manage your service appointments."
        action={
          <Button size="sm" onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4 mr-1" /> New Booking
          </Button>
        }
      />

      <Tabs defaultValue="active">
        <TabsList className="mb-6">
          <TabsTrigger value="active">
            Active ({active.length})
          </TabsTrigger>
          <TabsTrigger value="history">
            History ({completed.length})
          </TabsTrigger>
          <TabsTrigger value="cancelled">
            Cancelled ({cancelled.length})
          </TabsTrigger>
          <TabsTrigger value="all">
            All ({bookings.length})
          </TabsTrigger>
        </TabsList>
        <TabsContent value="active">{renderBookings(active)}</TabsContent>
        <TabsContent value="history">{renderBookings(completed)}</TabsContent>
        <TabsContent value="cancelled">{renderBookings(cancelled)}</TabsContent>
        <TabsContent value="all">{renderBookings(bookings)}</TabsContent>
      </Tabs>

      {/* New Booking Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Book a Service</DialogTitle>
          </DialogHeader>
          <BookingForm
            onSubmit={async (data) => {
              try {
                await createBooking(data);
                toast.success("Booking created!");
                setOpen(false);
              } catch {
                toast.error("Failed to create booking");
              }
            }}
            onCancel={() => setOpen(false)}
          />
        </DialogContent>
      </Dialog>

      {/* Booking Detail Dialog */}
      <Dialog open={!!selectedBooking} onOpenChange={() => setSelectedBooking(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Booking Details</DialogTitle>
          </DialogHeader>
          {selectedBooking && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Vehicle</p>
                  <p className="font-medium">
                    {selectedBooking.vehicle
                      ? `${selectedBooking.vehicle.year} ${selectedBooking.vehicle.make} ${selectedBooking.vehicle.model}`
                      : "—"}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Service</p>
                  <p className="font-medium">{selectedBooking.serviceType?.name ?? "—"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Date</p>
                  <p className="font-medium">{formatDate(selectedBooking.scheduledDate)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Time Slot</p>
                  <p className="font-medium">{selectedBooking.timeSlot}</p>
                </div>
                {selectedBooking.totalCost && (
                  <div>
                    <p className="text-muted-foreground">Total Cost</p>
                    <p className="font-medium">{formatCurrency(selectedBooking.totalCost)}</p>
                  </div>
                )}
              </div>
              <div>
                <p className="text-sm font-medium mb-3">Service Progress</p>
                <ServiceTimeline
                  currentStatus={selectedBooking.status}
                  createdAt={selectedBooking.createdAt}
                  updatedAt={selectedBooking.updatedAt}
                />
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}