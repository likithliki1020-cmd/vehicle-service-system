"use client";

import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatsCard } from "@/components/shared/StatsCard";
import { BookingCard } from "@/components/bookings/BookingCard";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { Car, CalendarCheck, Clock, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function CustomerDashboard() {
  const { user } = useCurrentUser();
  const bookings = useQuery(api.bookings.myBookings);
  const vehicles = useQuery(api.vehicles.myVehicles);

  if (bookings === undefined || vehicles === undefined) {
    return <LoadingSpinner />;
  }

  const activeBookings = bookings.filter((b) =>
    ["pending", "confirmed", "in_progress"].includes(b.status)
  );
  const completedBookings = bookings.filter((b) => b.status === "completed");
  const recentBookings = bookings.slice(0, 3);

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${user?.name?.split(" ")[0] ?? "there"} 👋`}
        description="Here's what's happening with your vehicles."
        action={
          <Link href="/customer/bookings">
            <Button size="sm">Book a Service</Button>
          </Link>
        }
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="My Vehicles" value={vehicles.length} icon={Car} description="Registered vehicles" />
        <StatsCard title="Active Bookings" value={activeBookings.length} icon={Clock} description="In progress" />
        <StatsCard title="Completed" value={completedBookings.length} icon={CheckCircle} description="Services done" />
        <StatsCard title="Total Bookings" value={bookings.length} icon={CalendarCheck} description="All time" />
      </div>
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-lg">Recent Bookings</h2>
          <Link href="/customer/bookings">
            <Button variant="ghost" size="sm">View all</Button>
          </Link>
        </div>
        {recentBookings.length === 0 ? (
          <div className="rounded-xl border bg-card p-8 text-center text-muted-foreground">
            <CalendarCheck className="h-10 w-10 mx-auto mb-3 opacity-40" />
            <p className="font-medium">No bookings yet</p>
            <p className="text-sm mt-1">Book your first service to get started.</p>
            <Link href="/customer/bookings" className="mt-4 inline-block">
              <Button size="sm">Book Now</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentBookings.map((booking) => (
              <BookingCard key={booking._id} booking={booking} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}