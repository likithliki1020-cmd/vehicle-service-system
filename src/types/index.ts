import { Id } from "../../convex/_generated/dataModel";

export type UserRole = "customer" | "mechanic" | "manager" | "admin";

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "cancelled";

export type JobStatus = "assigned" | "in_progress" | "completed";

export type NotificationType =
  | "booking"
  | "service_update"
  | "reminder"
  | "system";

export interface User {
  _id: Id<"users">;
  _creationTime: number;
  name?: string;
  email?: string;
  phone?: string;
  role?: UserRole;
  avatarUrl?: string;
  isActive?: boolean;
  createdAt?: number;
}

export interface Vehicle {
  _id: Id<"vehicles">;
  ownerId: Id<"users">;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  vin?: string;
  color?: string;
  mileage?: number;
  imageUrl?: string;
  createdAt: number;
}

export interface ServiceType {
  _id: Id<"serviceTypes">;
  name: string;
  description: string;
  estimatedDuration: number;
  basePrice: number;
  category: string;
  isActive: boolean;
}

export interface Booking {
  _id: Id<"bookings">;
  customerId: Id<"users">;
  vehicleId: Id<"vehicles">;
  serviceTypeId: Id<"serviceTypes">;
  scheduledDate: number;
  timeSlot: string;
  status: BookingStatus;
  notes?: string;
  assignedMechanicId?: Id<"users">;
  totalCost?: number;
  createdAt: number;
  updatedAt: number;
}