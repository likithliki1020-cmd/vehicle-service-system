import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export function useBookings() {
  const bookings = useQuery(api.bookings.myBookings);
  const createBooking = useMutation(api.bookings.create);
  const cancelBooking = useMutation(api.bookings.cancel);

  return {
    bookings: bookings ?? [],
    isLoading: bookings === undefined,
    createBooking,
    cancelBooking,
  };
}